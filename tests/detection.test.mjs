// Run with: node --test tests/
// Checks the detection rules in app.js and the page's privacy guarantees.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url);
const app = readFileSync(new URL('app.js', root), 'utf8');
const pages = ['index.html', 'ru/index.html', 'tr/index.html', 'kk/index.html'].map(p => [p, readFileSync(new URL(p, root), 'utf8')]);

// Load the detection core (rules, validators, analyze) without the page UI.
const start = app.indexOf('  var RULES_DOC');
const end = app.indexOf('\n  }\n', app.indexOf('return { html: html, plain: plain')) + 4;
assert.ok(start > 0 && end > start, 'detection core not found in app.js');
const ctx = {};
vm.runInNewContext(
  'var T = {}, document = { getElementById: function () { return {}; } };\n' +
  'var PH_RE = /\\[[A-Z_]{1,40}_\\d{1,6}\\]/g; function esc(s) { return s; }\n' +
  app.slice(start, end) + '\nthis.analyze = analyze;', ctx);
const { analyze } = ctx;

function restore(reply, tokens) {
  const lookup = Object.fromEntries(tokens.map(t => [t.ph, t.orig]));
  return reply.replace(/\[[A-Z_]{1,40}_\d{1,6}\]/g, m => (m in lookup ? lookup[m] : m));
}
const types = (text, extra) => Array.from(analyze(text, extra).tokens, t => t.type);

const MASKED = [
  ['пароль: Test12345', 'SECRET'],
  ['Пароль = Qwerty!2026', 'SECRET'],
  ['ПАРОЛЬ: Test12345', 'SECRET'],
  ['құпиясөз: Test12345', 'SECRET'],
  ['Құпия сөз: Test12345', 'SECRET'],
  ['şifre: Test12345', 'SECRET'],
  ['ŞİFRE: Test12345', 'SECRET'],
  ['Parola=Test12345', 'SECRET'],
  ['SECRET_KEY=abc123xyz789', 'SECRET'],
  ['key sk_live_51Hx9aQ2kLmN8pQrStUv here', 'API_KEY'],
  ['AKIAIOSFODNN7EXAMPLE', 'AWS_KEY'],
  ['ghp_abcdefghijklmnopqrstuvwxyz0123456789', 'GH_TOKEN'],
  ['postgres://app:S3cr3t@10.0.4.12/prod', 'DB_URL'],
  ['Authorization: Bearer abcdefghijklmnop1234', 'BEARER_TOKEN'],
  ['password=correct-horse-battery', 'SECRET'],
  ['write to anna.keller@example.com', 'EMAIL'],
  ['call +7 701 234 56 78', 'PHONE'],
  ['call 0532 123 45 67', 'PHONE_TR'],
  ['IBAN DE89370400440532013000', 'IBAN'],
  ['счёт KZ86125KZT5004100100', 'IBAN'],
  ['card 4111 1111 1111 1111', 'CARD'],
  ['ИИН 040312500125', 'KZ_IIN'],
  ['TC 10000000146', 'TR_TCKN'],
  ['СНИЛС 112-233-445 95', 'RU_SNILS'],
  ['ИНН 7707083893', 'RU_INN'],
  ['паспорт N12345678', 'PASSPORT'],
  ['DB_HOST=10.24.3.17', 'IP_ADDRESS'],
];
for (const [text, type] of MASKED) {
  test(`masks ${type}: ${text}`, () => {
    assert.ok(types(text).includes(type), `got ${JSON.stringify(types(text))}`);
  });
}

const LEFT_ALONE = [
  ['Я забыл пароль и не могу войти', 'a Russian sentence about a password'],
  ['Şifre değiştirmek istiyorum', 'a Turkish sentence about a password'],
  ['order 123456789012 shipped', 'a 12-digit number that is not a valid IIN'],
  ['card 4111 1111 1111 1112', 'a card number that fails the Luhn check'],
  ['IBAN DE89370400440532013001', 'an IBAN that fails mod-97'],
  ['version 999.1.2.3', 'an impossible IP address'],
  ['TC 12345678901', 'a TC number with wrong check digits'],
  ['The meeting is at 10:30 in room 4', 'ordinary text'],
];
for (const [text, why] of LEFT_ALONE) {
  test(`leaves alone ${why}`, () => {
    assert.deepEqual(types(text), []);
  });
}

test('custom words are masked case-insensitively', () => {
  assert.deepEqual(types('Jane Doe from ACME BANK', 'Acme Bank, Jane Doe'), ['CUSTOM', 'CUSTOM']);
});

test('same value gets the same placeholder', () => {
  const a = analyze('a@b.co wrote to a@b.co and c@d.co');
  assert.equal(a.plain, '[EMAIL_1] wrote to [EMAIL_1] and [EMAIL_2]');
});

test('placeholders already in the text are not reused', () => {
  const a = analyze('[EMAIL_1] and x@y.co');
  assert.equal(a.plain, '[EMAIL_1] and [EMAIL_2]');
});

test('round trip: masked text restores to the original', () => {
  const text = 'DB_URL=postgres://u:p4ssw0rd@10.0.0.5/db\nCustomer x@y.kz, +7 701 234 56 78, IIN 040312500125';
  const a = analyze(text);
  assert.ok(!a.plain.includes('p4ssw0rd') && !a.plain.includes('x@y.kz') && !a.plain.includes('040312500125'));
  assert.equal(restore(a.plain, a.tokens), text);
});

test('a placeholder the AI changed is left as is, not guessed', () => {
  const a = analyze('mail x@y.co');
  assert.equal(restore('send to [EMAIL_9] and [Email_1]', a.tokens), 'send to [EMAIL_9] and [Email_1]');
});

// Privacy guarantees that can be checked from the source.
test('app.js has exactly one network call: the waitlist form', () => {
  assert.equal(app.match(/\bfetch\(/g).length, 1);
  assert.match(app, /fetch\(WAITLIST_URL/);
  for (const api of ['XMLHttpRequest', 'sendBeacon', 'WebSocket', 'EventSource', 'localStorage', 'sessionStorage', 'indexedDB', 'document.cookie', 'importScripts']) {
    assert.ok(!app.includes(api), `app.js uses ${api}`);
  }
});

for (const [name, html] of pages) {
  test(`${name}: CSP only allows connections to the waitlist form`, () => {
    const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
    assert.match(csp, /default-src 'none'/);
    assert.match(csp, /connect-src https:\/\/formspree\.io(;|$)/);
    assert.match(csp, /script-src 'self'(;|$)/);
    assert.match(csp, /form-action 'none'/);
  });
  test(`${name}: no inline or third-party scripts`, () => {
    const scripts = html.match(/<script\b[^>]*>/g) || [];
    assert.equal(scripts.length, 1);
    assert.match(scripts[0], /^<script src="\/app\.js(?:\?v=[0-9a-f]{8})?">$/);
  });
}

// File reading: unsupported bytes must be rejected, never shown as a safe version.
const fStart = app.indexOf('  // ---- file text');
const fEnd = app.indexOf('  // ---- open or drop a file');
const fctx = { TextDecoder, Uint8Array, DataView, Response, Blob, DecompressionStream };
vm.runInNewContext(app.slice(fStart, fEnd) + 'this.fileText = fileText;', fctx);
const read = async bytes => fctx.fileText(new Uint8Array(bytes).buffer);

test('reads UTF-8 text', async () => {
  assert.equal(await read(Buffer.from('Пароль: Test12345')), 'Пароль: Test12345');
});
for (const [why, bytes] of [
  ['a PDF', Buffer.from('%PDF-1.3\nstream')],
  ['a ZIP that is not a Word file', Buffer.from('PK\u0003\u0004 not really a zip, just some bytes')],
  ['binary data', Buffer.from([0xff, 0xd8, 0xff, 0x00])],
]) {
  test(`rejects ${why}`, async () => { await assert.rejects(read(bytes)); });
}

// Exercise the editor's own restoration logic, independent of the reference helper above.
const helperStart = app.indexOf('  function restoreWithMap(');
const helperEnd = app.indexOf('  function renderReply()', helperStart);
assert.ok(helperStart > 0 && helperEnd > helperStart);
vm.runInNewContext(app.slice(helperStart, helperEnd), ctx);

test('editor highlights escape markup in both views', () => {
  const a = analyze('<em>demo@example.com</em> & <Team>', '<Team>');
  for (const html of [a.raw, a.html]) {
    assert.ok(!html.includes('<em>') && !html.includes('<Team>'));
    assert.ok(html.includes('&lt;em&gt;') && html.includes('&amp;'));
  }
  assert.equal(a.plain, '<em>[EMAIL_1]</em> & [CUSTOM_1]');
  assert.equal(a.raw.match(/class="raw"/g).length, 2);
});
test('copy text has no display markup and repeated placeholders restore every time', () => {
  const text = 'Anna <test@example.com> asked Anna';
  const a = analyze(text, 'Anna');
  assert.equal(a.plain, '[CUSTOM_1] <[EMAIL_1]> asked [CUSTOM_1]');
  const r = ctx.restoreWithMap(a.plain, a.tokens);
  assert.equal(r.text, text);
  assert.equal(r.hits, 3);
});
test('restoration keeps unknown and edited placeholders unchanged', () => {
  const a = analyze('demo@example.com');
  const r = ctx.restoreWithMap('[Email_1] [EMAIL_9] [EMAIL_1]', a.tokens);
  assert.equal(r.text, '[Email_1] [EMAIL_9] demo@example.com');
  assert.equal(r.hits, 1);
});
const locale = {};
vm.runInNewContext(app.slice(app.indexOf('var I18N'), app.indexOf('var T = I18N')), locale);
for (const [lang, strings] of Object.entries(locale.I18N)) {
  test(lang + ' example masks all four values and restores exactly', () => {
    const a = analyze(strings.sample);
    assert.deepEqual(Array.from(a.tokens, t => t.type), ['EMAIL','API_KEY','IP_ADDRESS','PHONE']);
    assert.equal(ctx.restoreWithMap(a.plain, a.tokens).text, strings.sample);
  });
}

test('manual selection preserves commas, repeated phrases and exact restoration', () => {
  const original = 'Lin, Doe & Lin, Doe';
  const a = analyze(original, '', ['Lin, Doe']);
  assert.equal(a.plain, '[CUSTOM_1] & [CUSTOM_1]');
  assert.equal(ctx.restoreWithMap(a.plain, a.tokens).text, original);
});
test('a manual prefix does not expose the rest of a detected email', () => {
  const a = analyze('alex@example.com', '', ['alex']);
  assert.equal(a.plain, '[CUSTOM_1]');
  assert.equal(a.tokens[0].orig, 'alex@example.com');
});
test('parsers are self-hosted and only loaded on demand', () => {
  const loaders = readFileSync(new URL('imports.js',root), 'utf8');
  assert.doesNotMatch(loaders, /https?:|\bfetch\(/);
  assert.match(loaders, /cacheMethod:'none'/);
  for (const [,html] of pages) {
    assert.match(html, /worker-src 'self';/);
    assert.doesNotMatch(html, /src="[^"]*vendor/);
  }
});

test('mixed test key and IIN mask, repeat and restore without changing unrelated numbers', () => {
  const key = 'sk-test-8d7f3c2a1b0e';
  const iin = '040312500125';
  const text = `Ключ API: ${key}\nИИН ${iin}\nПовтор ${iin}\nЗаказ 040312500126`;
  const a = analyze(text);
  assert.equal(a.plain, 'Ключ API: [API_KEY_1]\nИИН [KZ_IIN_1]\nПовтор [KZ_IIN_1]\nЗаказ 040312500126');
  assert.equal(ctx.restoreWithMap(a.plain, a.tokens).text, text);
});

test('all editor locales link to the same free features and current script', () => {
  const versions = new Set();
  for (const [name, page] of pages) {
    for (const fragment of ['class="studio-entry"', 'lang="kk"', 'href="/Hushpaste-panel.zip"']) {
      assert.ok(page.includes(fragment), name + ' missing ' + fragment);
    }
    versions.add(page.match(/src="(\/app\.js[^"]*)"/)[1]);
    assert.doesNotMatch(page, /Hushpaste Pro|Coming soon/);
  }
  assert.equal(versions.size, 1);
});
