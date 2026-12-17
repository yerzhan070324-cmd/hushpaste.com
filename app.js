// ---- UI text (en / ru / tr), picked by <html lang> ----
var LANG = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2);
var I18N = {
  en: {
    tooLong: function (max) { return 'This text is longer than ' + max + ' characters, so nothing was processed. Split it into smaller parts.'; },
    notProcessed: 'not processed',
    fileTooLarge: 'This file is too large. Open a smaller part of it.',
    high: 'HIGH RISK · DO NOT PASTE UNMASKED', medium: 'PERSONAL DATA FOUND', none: 'NOTHING SENSITIVE DETECTED',
    copied: 'Copied',
    exampleReply: function (a, b) { return 'I would rotate ' + a + ' first, then check whether ' + b + ' appears in older logs or tickets.'; },
    netZero: 'Network check: 0 requests since this page loaded. Your text has not left this tab.',
    netSome: function (n) { return 'Network check: ' + n + (n === 1 ? ' request' : ' requests') + ' since this page loaded. Only the waitlist form is allowed to send.'; },
    netHow: 'Verify it: developer tools → Network',
    plans: { free: 'Free', pro: 'Pro', team: 'Team' },
    badEmail: 'Enter a valid email to join the waitlist.',
    joining: 'Joining…',
    saveFailed: 'Sorry, your email was not saved. Please try again in a minute.',
    saveFailedHtml: 'The form did not go through. Write to <a href="mailto:hello@gethushpaste.com?subject=Waitlist">hello@gethushpaste.com</a> and I will add you by hand.',
    sample: "Why did this API request fail?\n\nEmail: alex@example.com\nAPI key: sk-test-8d7f3c2a1b0e\nIP address: 192.168.1.42\nPhone: +1 415 555 0142"
  },
  ru: {
    tooLong: function (max) { return 'Текст длиннее ' + max + ' символов, поэтому он не обработан. Разбейте его на части.'; },
    notProcessed: 'не обработано',
    fileTooLarge: 'Файл слишком большой. Откройте его часть.',
    high: 'ВЫСОКИЙ РИСК · НЕ ВСТАВЛЯЙТЕ БЕЗ МАСКИРОВКИ', medium: 'НАЙДЕНЫ ЛИЧНЫЕ ДАННЫЕ', none: 'НИЧЕГО ЧУВСТВИТЕЛЬНОГО НЕ НАЙДЕНО',
    copied: 'Скопировано',
    exampleReply: function (a, b) { return 'Сначала я бы заменил ' + a + ', а потом проверил, не встречается ли ' + b + ' в старых логах и заявках.'; },
    labels: { 'Private key': 'Приватный ключ', 'Database URL': 'URL базы данных', 'API key': 'API-ключ', 'AWS key': 'Ключ AWS', 'Google key': 'Ключ Google', 'Slack token': 'Токен Slack', 'GitHub token': 'Токен GitHub', 'SendGrid key': 'Ключ SendGrid', 'npm token': 'Токен npm', 'Bearer token': 'Bearer-токен', 'Secret in URL': 'Секрет в URL', 'Password': 'Пароль', 'Phone': 'Телефон', 'Card number': 'Номер карты', 'IIN': 'ИИН', 'IP address': 'IP-адрес', 'Your words': 'Ваши слова', 'SNILS': 'СНИЛС', 'INN': 'ИНН', 'Passport': 'Паспорт' },
    netZero: 'Проверка сети: 0 запросов с момента загрузки страницы. Ваш текст не покидал эту вкладку.',
    netSome: function (n) { return 'Проверка сети: запросов с момента загрузки страницы: ' + n + '. Отправлять данные разрешено только форме листа ожидания.'; },
    netHow: 'Проверьте сами: инструменты разработчика → Network',
    plans: { free: 'Free', pro: 'Pro', team: 'Team' },
    badEmail: 'Введите корректный email, чтобы попасть в список.',
    joining: 'Отправляем…',
    saveFailed: 'Не удалось сохранить email. Попробуйте ещё раз через минуту.',
    saveFailedHtml: 'Форма не сработала. Напишите на <a href="mailto:hello@gethushpaste.com?subject=Waitlist">hello@gethushpaste.com</a> — добавлю вас вручную.',
    sample: "Почему не проходит запрос к API?\n\nПочта: alex@example.com\nКлюч API: sk-test-8d7f3c2a1b0e\nIP-адрес: 192.168.1.42\nТелефон: +1 415 555 0142"
  },
  tr: {
    tooLong: function (max) { return 'Bu metin ' + max + ' karakterden uzun, bu yüzden işlenmedi. Daha küçük parçalara bölün.'; },
    notProcessed: 'işlenmedi',
    fileTooLarge: 'Bu dosya çok büyük. Daha küçük bir bölümünü açın.',
    high: 'YÜKSEK RİSK · MASKELEMEDEN YAPIŞTIRMAYIN', medium: 'KİŞİSEL VERİ BULUNDU', none: 'HASSAS BİR ŞEY BULUNMADI',
    copied: 'Kopyalandı',
    exampleReply: function (a, b) { return 'Önce ' + a + ' değerini yenilerdim, sonra ' + b + ' eski kayıtlarda veya taleplerde geçiyor mu diye bakardım.'; },
    labels: { 'Private key': 'Özel anahtar', 'Database URL': 'Veritabanı URL', 'API key': 'API anahtarı', 'AWS key': 'AWS anahtarı', 'Google key': 'Google anahtarı', 'Slack token': 'Slack token', 'GitHub token': 'GitHub token', 'SendGrid key': 'SendGrid anahtarı', 'npm token': 'npm token', 'Secret in URL': 'URL’de sır', 'Password': 'Parola', 'Email': 'E-posta', 'Phone': 'Telefon', 'Card number': 'Kart numarası', 'IIN': 'IIN', 'IP address': 'IP adresi', 'Your words': 'Sizin kelimeleriniz', 'Passport': 'Pasaport' },
    netZero: 'Ağ kontrolü: sayfa yüklendiğinden beri 0 istek. Metniniz bu sekmeden çıkmadı.',
    netSome: function (n) { return 'Ağ kontrolü: sayfa yüklendiğinden beri ' + n + ' istek. Yalnızca bekleme listesi formunun veri göndermesine izin verilir.'; },
    netHow: 'Kendiniz doğrulayın: geliştirici araçları → Network',
    plans: { free: 'Free', pro: 'Pro', team: 'Team' },
    badEmail: 'Bekleme listesine katılmak için geçerli bir e-posta girin.',
    joining: 'Gönderiliyor…',
    saveFailed: 'E-postanız kaydedilemedi. Lütfen bir dakika sonra tekrar deneyin.',
    saveFailedHtml: 'Form gönderilemedi. <a href="mailto:hello@gethushpaste.com?subject=Waitlist">hello@gethushpaste.com</a> adresine yazın, sizi elle ekleyeyim.',
    sample: "Bu API isteği neden başarısız oldu?\n\nE-posta: alex@example.com\nAPI anahtarı: sk-test-8d7f3c2a1b0e\nIP adresi: 192.168.1.42\nTelefon: +1 415 555 0142"
  }
};
I18N.kk = {
  ...I18N.en,
  labels:{'Private key':'Жабық кілт','API key':'API кілті','Database URL':'Дерекқор сілтемесі','Password':'Құпиясөз','Phone':'Телефон','Card number':'Карта нөмірі','IIN':'ЖСН','IP address':'IP мекенжайы','Your words':'Таңдалған сөздер','Passport':'Паспорт','Secret in URL':'Сілтемедегі құпия дерек'},
  tooLong:n=>'Мәтін '+n+' таңбадан ұзын. Бөліп енгіз.', notProcessed:'Өңделмеді',
  fileTooLarge:'Файл тым үлкен.', high:'Қауіп жоғары. Деректерді жасыр.', medium:'Жеке деректер табылды', none:'Құпия деректер анықталмады',
  copied:'Көшірілді', exampleReply:(a,b)=>a+' және '+b+' мәндерін тексер.',
  netZero:'Бет жүктелгеннен бері сұрау болмады.',netSome:n=>'Бет жүктелгеннен кейінгі сұраулар саны — '+n, netHow:'Тексеру үшін Network бөлімін аш.',
  badEmail:'Пошта мекенжайын тексер.', joining:'Қосылуда…', saveFailed:'Қайталап көр.', saveFailedHtml:'Қайталап көр.',
  sample:'Неге сұрау орындалмады?\n\nПошта: alex@example.com\nAPI key: sk-test-8d7f3c2a1b0e\nIP: 192.168.1.42\nТелефон: +1 415 555 0142'
};
var T = I18N[LANG] || I18N.en;

// Opened from the home screen on older iPhones: show only the tool (newer ones use the display-mode media query)
if (window.navigator && window.navigator.standalone === true) document.documentElement.classList.add('standalone');

// ---- SETTINGS ----
// The waitlist endpoint lives in <meta name="waitlist-url"> in the head, so it can be changed without touching this script
var WAITLIST_URL = (function () { var m = document.querySelector('meta[name="waitlist-url"]'); return m ? m.getAttribute('content') : ''; })();

(function () {
  'use strict';
  // Detection rules: same content as hushpaste-rules.json (single source of truth, copied here at build time).
  var RULES_DOC = {"rules":[{"id":"PRIVATE_KEY","pattern":"-----BEGIN [A-Z ]{0,30}PRIVATE KEY(?: BLOCK)?-----[\\s\\S]{0,12000}?(?:-----END [A-Z ]{0,30}PRIVATE KEY(?: BLOCK)?-----|$)","flags":"g","validator":null,"group":null},{"id":"DB_URL","pattern":"\\b[a-z][a-z0-9+.-]{1,30}:\\/\\/[^\\s:@\\/]{1,128}:[^\\s@\\/]{1,256}@[^\\s'\\\"]{1,512}","flags":"gi","validator":null,"group":null},{"id":"JWT","pattern":"\\beyJ[A-Za-z0-9_-]{8,}\\.[A-Za-z0-9_-]{8,}\\.[A-Za-z0-9_-]{8,}","flags":"g","validator":null,"group":null},{"id":"API_KEY","pattern":"\\b(?:sk|pk|rk)[-_](?=[A-Za-z0-9_-]*\\d)[A-Za-z0-9_-]{16,}","flags":"g","validator":null,"group":null},{"id":"AWS_KEY","pattern":"\\b(?:AKIA|ASIA)[0-9A-Z]{16}\\b","flags":"g","validator":null,"group":null},{"id":"GOOGLE_KEY","pattern":"\\bAIza[0-9A-Za-z_-]{35}","flags":"g","validator":null,"group":null},{"id":"SLACK_TOKEN","pattern":"\\bxox[baprs]-[A-Za-z0-9-]{10,}","flags":"g","validator":null,"group":null},{"id":"SLACK_WEBHOOK","pattern":"https:\\/\\/hooks\\.slack\\.com\\/services\\/[A-Za-z0-9_\\/-]{20,}","flags":"g","validator":null,"group":null},{"id":"GH_TOKEN","pattern":"\\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})","flags":"g","validator":null,"group":null},{"id":"SENDGRID_KEY","pattern":"\\bSG\\.[A-Za-z0-9_-]{22}\\.[A-Za-z0-9_-]{43}","flags":"g","validator":null,"group":null},{"id":"NPM_TOKEN","pattern":"\\bnpm_[A-Za-z0-9]{36}\\b","flags":"g","validator":null,"group":null},{"id":"BEARER_TOKEN","pattern":"Bearer\\s+[A-Za-z0-9._~+\\/-]{16,}=*","flags":"g","validator":null,"group":null},{"id":"BASIC_AUTH","pattern":"Basic\\s+([A-Za-z0-9+\\/]{12,}={0,2})","flags":"g","validator":null,"group":1},{"id":"URL_SECRET","pattern":"[?&](?:api[_-]?key|access[_-]?token|token|secret|password|key)=([^&\\s#]{6,})","flags":"gi","validator":null,"group":1},{"id":"SECRET","pattern":"(?:password|passwd|pwd|пароль|құпия[ _-]?сөз|ş[iİ]fre|parola|secret(?:[_-]?(?:access[_-]?)?key)?|token|api[_-]?(?:key|secret)|apikey|access[_-]?key|private[_-]?key)[\"']?\\s*[:=]\\s*[\"']?([^\\s\"',;]{6,})","flags":"gi","validator":null,"group":1},{"id":"EMAIL","pattern":"[A-Za-z0-9._%+-]{1,100}@[A-Za-z0-9.-]{1,255}\\.[A-Za-z]{2,24}","flags":"g","validator":null,"group":null},{"id":"PHONE","pattern":"\\+\\d[\\d\\s().-]{8,}\\d","flags":"g","validator":null,"group":null},{"id":"PHONE_LOCAL","pattern":"\\b8[\\s-]?\\(?\\d{3}\\)?[\\s-]?\\d{3}[\\s-]?\\d{2}[\\s-]?\\d{2}\\b","flags":"g","validator":null,"group":null},{"id":"PHONE_TR","pattern":"\\b05\\d{2}[\\s-]?\\d{3}[\\s-]?\\d{2}[\\s-]?\\d{2}\\b","flags":"g","validator":null,"group":null},{"id":"IBAN","pattern":"\\b[A-Z]{2}\\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,3})?\\b","flags":"g","validator":"iban_mod97","group":null},{"id":"CARD","pattern":"\\b\\d(?:[ -]?\\d){12,18}\\b","flags":"g","validator":"luhn","group":null},{"id":"KZ_IIN","pattern":"\\b\\d{12}\\b","flags":"g","validator":"kz_iin","group":null},{"id":"TR_TCKN","pattern":"\\b[1-9]\\d{10}\\b","flags":"g","validator":"tr_tckn","group":null},{"id":"RU_SNILS","pattern":"\\b\\d{3}-\\d{3}-\\d{3}[ -]\\d{2}\\b","flags":"g","validator":"ru_snils","group":null},{"id":"RU_INN","pattern":"(?:ИНН|INN)\\s*[:№#]?\\s*(\\d{12}|\\d{10})\\b","flags":"gi","validator":null,"group":1},{"id":"PASSPORT","pattern":"(?:паспорт|passport|pasaport)[^\\n\\d]{0,24}?([A-Z]{0,2}\\d[\\d ]{5,10}\\d)","flags":"gi","validator":null,"group":1},{"id":"IP_ADDRESS","pattern":"\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b","flags":"g","validator":"ipv4_octets","group":null},{"id":"US_SSN","pattern":"\\b\\d{3}-\\d{2}-\\d{4}\\b","flags":"g","validator":null,"group":null}]};
  var RULE_META = {"PRIVATE_KEY":["Private key","high"],"DB_URL":["Database URL","high"],"JWT":["JWT","high"],"API_KEY":["API key","high"],"AWS_KEY":["AWS key","high"],"GOOGLE_KEY":["Google key","high"],"SLACK_TOKEN":["Slack token","high"],"SLACK_WEBHOOK":["Slack webhook","high"],"GH_TOKEN":["GitHub token","high"],"SENDGRID_KEY":["SendGrid key","high"],"NPM_TOKEN":["npm token","high"],"BEARER_TOKEN":["Bearer token","high"],"BASIC_AUTH":["Basic auth","high"],"URL_SECRET":["Secret in URL","high"],"SECRET":["Password","high"],"EMAIL":["Email","medium"],"PHONE":["Phone","medium"],"PHONE_LOCAL":["Phone","medium"],"IBAN":["IBAN","high"],"CARD":["Card number","high"],"KZ_IIN":["IIN","high"],"IP_ADDRESS":["IP address","medium"],"US_SSN":["SSN","high"],"CUSTOM":["Your words","medium"],"PHONE_TR":["Phone","medium"],"TR_TCKN":["TC Kimlik","high"],"RU_SNILS":["SNILS","high"],"RU_INN":["INN","high"],"PASSPORT":["Passport","high"]};
  var MAX_CHARS = 300000;
  var SAMPLE = T.sample;
  var $ = function (id) { return document.getElementById(id); };
  var src = $('src'), reply = $('reply'), terms = $('terms');
  var cur = { tokens: [], masked: '' };
  var restoredText = '';
  var PH_RE = /\[[A-Z_]{1,40}_\d{1,6}\]/g;

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  var VALIDATORS = {
    luhn: function (v) {
      var d = v.replace(/\D/g, '');
      if (d.length < 13 || d.length > 19) return false;
      var sum = 0, alt = false;
      for (var i = d.length - 1; i >= 0; i--) {
        var n = d.charCodeAt(i) - 48;
        if (alt) { n *= 2; if (n > 9) n -= 9; }
        sum += n; alt = !alt;
      }
      return sum % 10 === 0;
    },
    iban_mod97: function (v) {
      var s = v.replace(/\s/g, '').toUpperCase();
      if (s.length < 15 || s.length > 34 || !/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) return false;
      var r = s.slice(4) + s.slice(0, 4), rem = 0;
      for (var i = 0; i < r.length; i++) {
        var c = r.charCodeAt(i), piece = c >= 65 ? String(c - 55) : String(c - 48);
        for (var j = 0; j < piece.length; j++) rem = (rem * 10 + (piece.charCodeAt(j) - 48)) % 97;
      }
      return rem === 1;
    },
    kz_iin: function (v) {
      if (!/^\d{12}$/.test(v)) return false;
      var d = v.split('').map(Number), w1 = [1,2,3,4,5,6,7,8,9,10,11], w2 = [3,4,5,6,7,8,9,10,11,1,2];
      function sum(w) { var t = 0; for (var i = 0; i < 11; i++) t += d[i] * w[i]; return t % 11; }
      var c = sum(w1);
      if (c === 10) c = sum(w2);
      return c !== 10 && c === d[11];
    },
    tr_tckn: function (v) {
      if (!/^[1-9]\d{10}$/.test(v)) return false;
      var d = v.split('').map(Number);
      var d10 = ((d[0] + d[2] + d[4] + d[6] + d[8]) * 7 - (d[1] + d[3] + d[5] + d[7])) % 10;
      if (d10 < 0) d10 += 10;
      var sum = 0;
      for (var i = 0; i < 10; i++) sum += d[i];
      return d10 === d[9] && sum % 10 === d[10];
    },
    ru_snils: function (v) {
      var d = v.replace(/\D/g, '');
      if (d.length !== 11) return false;
      var sum = 0;
      for (var i = 0; i < 9; i++) sum += (+d[i]) * (9 - i);
      var check = sum < 100 ? sum : (sum === 100 || sum === 101) ? 0 : sum % 101;
      if (check === 100) check = 0;
      return check === +d.slice(9);
    },
    ipv4_octets: function (v) {
      var p = v.split('.');
      if (p.length !== 4) return false;
      for (var i = 0; i < 4; i++) { if (!/^\d{1,3}$/.test(p[i]) || +p[i] > 255) return false; }
      return true;
    }
  };

  var COMPILED = RULES_DOC.rules.map(function (r) {
    return {
      id: r.id,
      re: new RegExp(r.pattern, r.flags.indexOf('g') > -1 ? r.flags : r.flags + 'g'),
      group: r.group,
      validator: r.validator ? VALIDATORS[r.validator] : null
    };
  });

  function analyze(text, extra, selections = []) {
    var rules = [];
    (extra || '').split(',').concat(selections).forEach(function (t) {
      var w = t.trim();
      if (w.length >= 2) rules.push({ id: 'CUSTOM', re: new RegExp(w.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&'), 'gi'), group: null, validator: null });
    });
    COMPILED.forEach(function (r) { rules.push(r); });

    var found = [];
    rules.forEach(function (r, pri) {
      var re = r.re, m;
      re.lastIndex = 0;
      while ((m = re.exec(text)) !== null) {
        if (!m[0].length) { re.lastIndex++; continue; }
        var value = m[0], start = m.index;
        if (r.group === 1) {
          if (!m[1]) continue;
          value = m[1]; start = m.index + m[0].length - m[1].length;
        }
        if (r.validator && !r.validator(value)) continue;
        found.push({ type: r.id, start: start, end: start + value.length, value: value, pri: pri });
      }
    });
    found.sort(function (a, b) { return a.start - b.start || a.pri - b.pri || b.end - a.end; });
    var acc = [], last = 0;
    found.forEach(function (f) { if (f.start >= last) { acc.push(f); last = f.end; }
      else if (f.end > last) {
        // A selection overlapping a detected value must never expose its suffix.
        const prev = acc[acc.length - 1];
        prev.end = last = f.end;
        prev.value = text.slice(prev.start, last);
      } });

    // placeholders already present in the text must not be reused
    var existing = Object.create(null);
    (text.match(PH_RE) || []).forEach(function (p) { existing[p] = true; });

    var counters = {}, map = {}, order = [], raw = '', html = '', plain = '', pos = 0;
    acc.forEach(function (f) {
      var gap = text.slice(pos, f.start);
      raw += esc(gap) + '<span class="raw">' + esc(f.value) + '</span>';
      html += esc(gap); plain += gap;
      var norm = (f.type === 'EMAIL' || f.type === 'CUSTOM') ? f.value.toLowerCase() : f.value;
      var key = f.type + '|' + norm;
      if (!map[key]) {
        var n = counters[f.type] || 0, ph;
        do { n++; ph = '[' + f.type + '_' + n + ']'; } while (existing[ph]);
        counters[f.type] = n;
        map[key] = ph;
        order.push({ ph: ph, orig: f.value, type: f.type });
      }
      const kind = f.type === 'CUSTOM' ? 'manual' : (RULE_META[f.type] || [])[1] === 'high' ? 'secret' : 'personal';
      html += '<span class="tok" data-kind="' + kind + '">' + esc(map[key]) + '</span>';
      plain += map[key];
      pos = f.end;
    });
    var tail = text.slice(pos);
    html += esc(tail); plain += tail;
    return { html: html, plain: plain, count: acc.length, tokens: order, raw: raw + esc(tail) };
  }

  // The same pass supplies the output and the non-editable highlight layer.
  var timer, noticeTimer, fileVersion = 0;
  var mirror = $('mirror'), sampleShowing = true;
  var copyButton = $('copy1'), replyButton = $('copy2');
  var ui = {
    kk: {
      count:n=>n+' жасырылды', restored:n=>n+' қайтарылды',length:n=>n+' таңба',
      noCopy:'Мәтінді өзің көшір.', ready:n=>n+' мән дайын', none:'Алдымен деректерді жасыр.',
      example:(a,b)=>a+' үшін '+b+' мекенжайынан кіруді тексер.', update:'Мәтін өзгерді. Жаңа белгілер үшін жауапты өшір.',
      file:'Файл ашылды',loading:'Оқылуда…',change:'Тілді ауыстырсаң, мәтін өшеді. Жалғастырасың ба?'
    },
    en: {
      count: n => n + ' hidden', restored: n => n + ' restored', length: n => n + (n === 1 ? ' character' : ' characters'),
      noCopy: 'Select the result and copy it manually.', ready: n => n + (n === 1 ? ' original available' : ' originals available'),
      none: 'Mask some text first to create replacements.', example: (a,b) => 'Check whether ' + a + ' has access from ' + b + '.',
      update: 'The source changed. Clear this reply to use the new replacements.',
      file: 'Opened in this tab', loading: 'Reading file…',
      change: 'Changing languages will clear your text and replacements. Continue?'
    },
    ru: {
      count: n => 'Скрыто ' + n, restored: n => 'Возвращено ' + n, length: n => 'Символов ' + n,
      noCopy: 'Выделите результат и скопируйте вручную.', ready: n => 'Доступно замен — ' + n,
      none: 'Сначала скройте данные в исходном тексте.', example: (a,b) => 'Проверьте, есть ли у ' + a + ' доступ с адреса ' + b + '.',
      update: 'Исходный текст изменён. Очистите ответ, чтобы применить новые замены.',
      file: 'Файл открыт в этой вкладке', loading: 'Читаем файл…',
      change: 'При смене языка текст и замены удалятся. Продолжить?'
    },
    tr: {
      count: n => n + ' gizli', restored: n => n + ' geri yüklendi', length: n => n + ' karakter',
      noCopy: 'Sonucu seçip elle kopyala.', ready: n => n + ' orijinal değer var',
      none: 'Önce orijinal metindeki verileri gizle.', example: (a,b) => a + ' hesabının ' + b + ' adresinden erişimi olup olmadığını kontrol et.',
      update: 'Kaynak değişti. Yeni değerleri kullanmak için yanıtı temizle.',
      file: 'Dosya bu sekmede açıldı', loading: 'Dosya okunuyor…',
      change: 'Dil değişince metin ve değişiklikler silinecek. Devam edilsin mi?'
    }
  }[LANG];
  var replyMap = null;
  const selections = new Set();
  const labels = {
    en:['Hide selection','Check unrecognized placeholders before copying.', 'Check extracted text for missing or incorrect words before sharing.', 'PDF page without text. Open a screenshot of that page instead.', 'Cannot read this file. Try an unlocked text PDF, PNG, JPEG, WebP, DOCX or UTF-8 text.', 'Limit: 10 MB, 80 PDF pages, 16 MP per image and 300,000 characters.', 'Undo', 'Cancel', 'Select 2–500 characters.'],
    ru:['Скрыть выделенное','Перед копированием проверьте нераспознанные метки.', 'Проверьте распознанный текст. Возможны ошибки и пропуски.', 'В PDF есть страница без текста. Откройте её скриншот.', 'Не удалось прочитать файл. Подойдут PDF с текстом без пароля, PNG, JPEG, WebP, DOCX и текст UTF-8.', 'Лимиты — 10 МБ, 80 страниц PDF, 16 Мп и 300 000 символов.', 'Отменить', 'Стоп', 'Выделите от 2 до 500 символов.'],
    tr:['Seçimi gizle','Kopyalamadan önce bilinmeyen etiketleri kontrol et.', 'Paylaşmadan önce eksik veya hatalı kelimeleri kontrol et.', 'PDF sayfasında metin yok. Ekran görüntüsünü aç.', 'Dosya okunamadı. Şifresiz metin PDF, PNG, JPEG, WebP, DOCX veya UTF-8 metin dene.', 'Sınırlar: 10 MB, 80 PDF sayfası, 16 MP ve 300.000 karakter.', 'Geri al', 'İptal', '2–500 karakter seç.'],
    kk:['Таңдалғанды жасыру','Көшіру алдында белгісіз белгілерді тексер.', 'Мәтінде қате немесе түсіп қалған сөздер болуы мүмкін. Тексеріп шық.', 'PDF бетінде мәтін жоқ. Скриншотты аш.', 'Файл оқылмады. Мәтіні бар PDF, PNG, JPEG, WebP, DOCX немесе UTF-8 файлын аш.', 'Шектеулер — 10 МБ, 80 бет, 16 Мп және 300 000 таңба.', 'Болдырмау','Тоқтату','2–500 таңбаны таңда.']
  }[LANG];
  let activeImport;
  function cancelImport() {
    if (activeImport) activeImport.abort();
    activeImport = null;
    $('importState').hidden = true;
  }
  $('cancelImport').onclick = () => { ++fileVersion; cancelImport(); render(); };
  $('cancelImport').textContent = labels[7];
  $('hideSelection').textContent = labels[0];
  $('undoSelection').textContent = labels[6];
  function showSelection() {
    $('hideSelection').hidden = src.selectionEnd <= src.selectionStart || sampleShowing;
  }
  document.addEventListener('selectionchange', showSelection);
  src.addEventListener('select', showSelection);
  $('hideSelection').onpointerdown = e => e.preventDefault();
  $('hideSelection').onclick = () => {
    const phrase = src.value.slice(src.selectionStart, src.selectionEnd).trim();
    if (phrase.length < 2 || phrase.length > 500 || selections.size >= 100) return notice(labels[8]);
    selections.add(phrase);
    src.setSelectionRange(src.selectionEnd, src.selectionEnd);
    showSelection();
    schedule();
  };
  $('undoSelection').onclick = () => { selections.delete([...selections].pop()); schedule(); };
  function notice(text) {
    clearTimeout(noticeTimer);
    $('feedback').textContent = text;
    $('feedback').hidden = false;
    noticeTimer = setTimeout(function () { $('feedback').hidden = true; }, 3500);
  }

  function restoreWithMap(value, tokens) {
    var lookup = new Map(tokens.map(t => [t.ph, t.orig]));
    var hits = 0;
    var text = value.replace(PH_RE, function (ph) {
      if (!lookup.has(ph)) return ph;
      hits++;
      return lookup.get(ph);
    });
    return { text, hits };
  }

  function renderReply() {
    // Keep an existing reply tied to its original set of values while a new prompt is edited.
    if (!reply.value) replyMap = null;
    else if (!replyMap && cur.tokens.length) replyMap = cur.tokens;
    var originals = replyMap || cur.tokens;
    var tooLong = reply.value.length > MAX_CHARS;
    var result = restoreWithMap(tooLong ? '' : reply.value, originals);
    restoredText = result.text;
    $('unknown').hidden = !/\[[a-z][a-z_ -]{0,40}[_ -]\d{1,6}\]/i.test(restoredText);
    $('unknown').textContent = labels[1];
    $('restored').textContent = tooLong ? T.tooLong(MAX_CHARS) : restoredText;
    $('restCount').textContent = tooLong ? T.notProcessed : ui.restored(result.hits);
    $('restCount').classList.toggle('idle', !result.hits);
    $('keyCount').textContent = replyMap && replyMap !== cur.tokens ? ui.update :
      (originals.length ? ui.ready(originals.length) : ui.none);
    replyButton.disabled = !restoredText.trim();
    $('btnExample').disabled = !cur.tokens.length;
    $('clearReply').disabled = !reply.value;
  }

  function alignMirror() {
    if (!src.clientWidth) return;
    mirror.style.width = src.clientWidth + 'px';
    mirror.scrollTop = src.scrollTop;
    mirror.scrollLeft = src.scrollLeft;
  }

  function render(error) {
    clearTimeout(timer);
    var text = src.value;
    if (text.length > MAX_CHARS) error = T.tooLong(MAX_CHARS.toLocaleString());
    var a = error ? {tokens: [], plain: '', count: 0, raw: '', html: ''} : analyze(text, terms.value, [...selections]);
    cur = { tokens: a.tokens, masked: a.plain };
    $('out').innerHTML = error ? esc(error) : a.html;
    $('out').classList.toggle('err', !!error);
    $('count').textContent = error ? T.notProcessed : ui.count(a.count);
    $('mapBox').disabled = !a.count;
    $('length').textContent = ui.length(a.plain.length.toLocaleString(LANG));
    copyButton.disabled = !a.plain.trim();
    $('btnClear').disabled = !text && !error && !terms.value && !reply.value;
    $('undoSelection').hidden = !selections.size;
    var n = terms.value.split(',').filter(t => t.trim().length > 1).length;
    if (!$('btnTerms').dataset.label) $('btnTerms').dataset.label = $('btnTerms').textContent;
    $('btnTerms').querySelector('span').textContent = $('btnTerms').dataset.label + (n ? ' (' + n + ')' : '');
    mirror.innerHTML = a.raw + '\n';
    alignMirror();
    $('map').replaceChildren();
    renderReply();
  }

  function openMap() {
    renderRisk(cur.tokens);
    $('map').innerHTML = cur.tokens.map(t => '<div class="r"><span>' + esc(t.ph) +
      '</span><span>' + esc(t.orig) + '</span></div>').join('');
    $('mapDialog').showModal();
  }

  function renderRisk(tokens) {
    var box = $('risk');
    if (!src.value.trim()) { box.textContent = ''; box.hidden = true; return; }
    box.hidden = false;
    var counts = {}, order = [], level = 'none';
    tokens.forEach(function (t) {
      if (!counts[t.type]) { counts[t.type] = 0; order.push(t.type); }
      counts[t.type]++;
    });
    order.sort(function (x, y) {
      var sx = (RULE_META[x] || [])[1] === 'high' ? 0 : 1, sy = (RULE_META[y] || [])[1] === 'high' ? 0 : 1;
      return sx - sy || counts[y] - counts[x];
    });
    var chips = '';
    order.forEach(function (type) {
      var m = RULE_META[type] || [type, 'medium'];
      if (m[1] === 'high') level = 'high'; else if (level === 'none') level = 'medium';
      chips += '<span class="chip ' + m[1] + '">' + esc((T.labels && T.labels[m[0]]) || m[0]) + (counts[type] > 1 ? ' ×' + counts[type] : '') + '</span>';
    });
    var title = T[level];
    box.innerHTML = '<span class="lvl ' + level + '">' + title + '</span>' + chips;
  }

  // ---- file text (plain text and Word .docx) ----
  function fileText(buf) {
    var bytes = new Uint8Array(buf);
    if (bytes[0] === 0x50 && bytes[1] === 0x4B) return docxText(bytes);
    var text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    if (text.slice(0, 5) === '%PDF-' || text.indexOf('\u0000') !== -1) throw new Error('unsupported');
    return text;
  }
  // A .docx is a ZIP archive. Find each text part in its central directory and unpack it in the browser.
  function docxText(bytes) {
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var end = bytes.length - 22;
    while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
    if (end < 0) throw new Error('unsupported');
    var count = view.getUint16(end + 10, true), p = view.getUint32(end + 16, true), parts = {};
    for (var i = 0; i < count; i++) {
      var nameLen = view.getUint16(p + 28, true);
      var name = new TextDecoder().decode(bytes.subarray(p + 46, p + 46 + nameLen));
      parts[name] = { method: view.getUint16(p + 10, true), size: view.getUint32(p + 20, true), full: view.getUint32(p + 24, true), at: view.getUint32(p + 42, true) };
      p += 46 + nameLen + view.getUint16(p + 30, true) + view.getUint16(p + 32, true);
    }
    if (!parts['word/document.xml']) throw new Error('unsupported');
    var names = Object.keys(parts).filter(function (n) { return /^word\/(header\d*|footer\d*|footnotes|endnotes)\.xml$/.test(n); }).sort();
    names.unshift('word/document.xml');
    return Promise.all(names.map(function (n) {
      var f = parts[n];
      if (f.full > 20000000) throw new Error('too large');
      var from = f.at + 30 + view.getUint16(f.at + 26, true) + view.getUint16(f.at + 28, true);
      var data = bytes.subarray(from, from + f.size);
      if (f.method === 0) return new TextDecoder().decode(data);
      return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    })).then(function (xmls) {
      var text = xmls.map(wordXmlText).filter(function (t) { return t.trim(); }).join('\n');
      if (!text) throw new Error('empty');
      return text;
    });
  }
  function wordXmlText(xml) {
    var out = '', re = /<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>|<w:tab\/>|<w:(?:br|cr)(?:\s[^>]*)?\/>|<\/w:p>/g, m;
    while ((m = re.exec(xml))) out += m[1] !== undefined ? m[1] : m[0] === '<w:tab/>' ? '\t' : '\n';
    return out.replace(/&(lt|gt|quot|apos|amp|#\d+|#x[0-9a-fA-F]+);/g, function (_, e) {
      if (e.charAt(0) === '#') return String.fromCodePoint(e.charAt(1) === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
      return { lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' }[e];
    });
  }

  // ---- open or drop a file (read locally, never uploaded) ----
  // ---- interactive editor ----
  async function loadFile(file) {
    if (!file) return;
    cancelImport();
    clearTimeout(timer);
    $('review').hidden = true;
    const version = ++fileVersion;
    const controller = activeImport = new AbortController();
    const timeout = setTimeout(() => {
      if (version !== fileVersion) return;
      ++fileVersion;
      cancelImport();
      render(labels[4]);
    }, 120000);
    const progress = value => {
      if (version === fileVersion) $('importProgress').textContent = ui.loading + ' ' + value;
    };
    $('importState').hidden = false;
    progress('');
    copyButton.disabled = $('mapBox').disabled = true;
    const rich = /\.(pdf|png|jpe?g|webp)$/i.test(file.name) || /^(application\/pdf|image\/)/.test(file.type);
    try {
      if (file.size > (rich ? 10485760 : MAX_CHARS * 4)) throw Error('limit');
      const text = rich ? await (await import('/imports.js')).extract(file, LANG, progress, controller.signal, MAX_CHARS)
                        : await fileText(await file.arrayBuffer());
      if (version !== fileVersion) return;
      if (!text.trim()) throw Error('empty');
      if (text.length > MAX_CHARS) throw Error('limit');
      setSource(text, false);
      if (rich) {
        $('review').textContent = labels[2];
        $('review').hidden = false;
      }
      notice(ui.file);
    } catch (err) {
      if (version !== fileVersion) return;
      cancelImport();
      const reason = err.message === 'limit' ? (rich ? labels[5] : T.fileTooLarge) : err.message === 'scan' ? labels[3] : labels[4];
      render(reason);
      notice(reason);
    } finally { clearTimeout(timeout); }
  }

  function setSource(text, sample) {
    ++fileVersion;
    cancelImport();
    selections.clear();
    $('hideSelection').hidden = $('review').hidden = true;
    sampleShowing = sample;
    src.value = text;
    src.scrollTop = 0;
    reply.value = '';
    $('out').scrollTop = 0;
    render();
  }
  $('btnFile').addEventListener('click', () => $('file').click());
  $('file').addEventListener('change', function () { loadFile(this.files[0]); this.value = ''; });
  var srcPanel = $('sourcePanel');
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(function (event) {
    srcPanel.addEventListener(event, function (e) {
      if (!e.dataTransfer || !Array.from(e.dataTransfer.types).includes('Files')) return;
      e.preventDefault();
      if (event === 'dragleave' && srcPanel.contains(e.relatedTarget)) return;
      srcPanel.classList.toggle('drag', event === 'dragenter' || event === 'dragover');
      if (event === 'drop') loadFile(e.dataTransfer.files[0]);
    });
  });

  function schedule() {
    cancelImport();
    ++fileVersion;
    clearTimeout(timer);
    if (src.value.length < 20000) return render();
    copyButton.disabled = replyButton.disabled = $('mapBox').disabled = true;
    mirror.textContent = '';
    $('out').textContent = '';
    timer = setTimeout(render, 150);
  }
  function copy(text, button) {
    if (!text || button.disabled) return;
    var label = button.querySelector('span');
    if (!button.dataset.normal) button.dataset.normal = label.textContent;
    function done() {
      clearTimeout(button.reset);
      button.classList.add('copied');
      label.textContent = T.copied;
      button.reset = setTimeout(function () {
        button.classList.remove('copied');
        label.textContent = button.dataset.normal;
      }, 1600);
    }
    function fallback() {
      var field = document.createElement('textarea');
      field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      field.value = text;
      document.body.append(field);
      try {
        field.select();
        if (document.execCommand('copy')) done();
        else notice(ui.noCopy);
      } catch { notice(ui.noCopy); }
      finally { field.remove(); button.focus({ preventScroll: true }); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  function showTab(tab, navigate) {
    ['mask', 'restore'].forEach(function (mode) {
      var active = mode === tab, btn = $(mode + 'Tab');
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
      $(mode + 'Panel').hidden = !active;
      if (active && navigate) btn.focus();
    });
    if (tab === 'mask') alignMirror();
  }
  ['mask','restore'].forEach(function (name) {
    var btn = $(name + 'Tab');
    btn.addEventListener('click', () => showTab(name));
    btn.addEventListener('keydown', function (e) {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      showTab(e.key === 'Home' ? 'mask' : e.key === 'End' ? 'restore' :
        name === 'mask' ? 'restore' : 'mask', true);
    });
  });
  document.querySelectorAll('[data-jump]').forEach(button => {
    button.addEventListener('click', function () {
      var el = $(this.dataset.jump);
      el.focus({ preventScroll: true });
      el.parentNode.scrollIntoView({ block: 'center' });
    });
  });
  document.querySelectorAll('a[href="#demo"], .skip').forEach(a => a.addEventListener('click', () => showTab('mask')));
  $('mapBox').addEventListener('click', openMap);
  $('mapDialog').addEventListener('close', () => $('map').replaceChildren());
  $('btnTerms').addEventListener('click', () => { $('termsDialog').showModal(); terms.focus(); });
  $('local').addEventListener('click', () => $('localDialog').showModal());
  document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => btn.closest('dialog').close()));
  terms.addEventListener('keydown', e => { if (e.key === 'Enter') $('termsDialog').close(); });
  document.querySelectorAll('dialog').forEach(box => {
    box.addEventListener('click', function (e) {
      if (e.target !== box) return;
      var rect = box.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) box.close();
    });
  });
  var menus = document.querySelectorAll('.pop');
  document.addEventListener('click', function (e) {
    menus.forEach(menu => { if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menus.forEach(function (menu) {
      if (menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
    });
  });
  // Keep pending replacements in their original tab while drafting a prompt.
  document.querySelectorAll('.studio-entry, .studio-link').forEach(link => {
    link.addEventListener('click', () => {
      link.target = ((!sampleShowing && src.value) || terms.value || reply.value || activeImport) ? '_blank' : '_self';
      link.rel = 'noopener';
    });
  });
  document.querySelectorAll('.languages a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.lang === LANG || (((!sampleShowing && src.value) || terms.value || reply.value) && !window.confirm(ui.change))) e.preventDefault();
    });
  });

  src.addEventListener('input', () => {
    sampleShowing = false;
    if (!src.value) { selections.clear(); $('review').hidden = true; }
    schedule();
  });
  src.addEventListener('paste', e => {
    const image = e.clipboardData?.files[0];
    if (image && image.type.startsWith('image/')) { e.preventDefault(); loadFile(image); }
    else if (sampleShowing) src.select();
  });
  src.addEventListener('focus', () => { if (sampleShowing) src.select(); });
  src.addEventListener('mouseup', e => { if (sampleShowing && src.selectionStart === src.selectionEnd) { src.select(); e.preventDefault(); } });
  src.addEventListener('scroll', alignMirror);
  window.addEventListener('resize', alignMirror);
  if (document.fonts) document.fonts.ready.then(alignMirror);
  terms.addEventListener('input', schedule);
  reply.addEventListener('input', renderReply);
  $('btnSample').addEventListener('click', () => setSource(SAMPLE, true));
  $('btnClear').addEventListener('click', function () {
    terms.value = '';
    setSource('', false);
    src.focus({ preventScroll: true });
  });
  $('clearReply').addEventListener('click', function () {
    reply.value = '';
    renderReply();
    reply.focus({ preventScroll: true });
  });
  $('btnExample').addEventListener('click', function () {
    var t = cur.tokens;
    if (!t.length) return;
    replyMap = null;
    var ip = t.find(item => item.type === 'IP_ADDRESS');
    reply.value = ip && t[0].type === 'EMAIL' ? ui.example(t[0].ph, ip.ph) : T.exampleReply(t[0].ph, (t[1] || t[0]).ph);
    renderReply();
  });
  copyButton.addEventListener('click', () => copy(cur.masked, copyButton));
  replyButton.addEventListener('click', () => copy(restoredText, replyButton));
  setSource(SAMPLE, true);

  // ---- plan picker ----
  var PLAN_LABELS = T.plans;
  function currentPlan() {
    var c = document.querySelector('input[name=plan]:checked');
    return c ? c.value : 'pro';
  }
  function syncPlan() {
    var label = PLAN_LABELS[currentPlan()];
    Array.prototype.forEach.call(document.querySelectorAll('.plan-name'), function (el) { el.textContent = label; });
  }
  Array.prototype.forEach.call(document.querySelectorAll('input[name=plan]'), function (r) { r.addEventListener('change', syncPlan); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-plan]'), function (a) {
    a.addEventListener('click', function () {
      var r = document.querySelector('input[name=plan][value="' + a.getAttribute('data-plan') + '"]');
      if (r) { r.checked = true; syncPlan(); }
    });
  });
  syncPlan();

  // ---- waitlist forms ----
  function showOk() {
    Array.prototype.forEach.call(document.querySelectorAll('.wl'), function (w) {
      w.querySelector('form').hidden = true;
      w.querySelector('.ok').hidden = false;
    });
  }
  var forms = document.querySelectorAll('.wl form');
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type=email]');
      var err = form.querySelector('.err');
      var btn = form.querySelector('button');
      var v = input.value.trim();
      if (!/^\S+@\S+\.\S+$/.test(v)) { err.textContent = T.badEmail; err.hidden = false; return; }
      err.hidden = true;
      if (!WAITLIST_URL) { showOk(); return; }
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = T.joining;
      function fail() {
        btn.disabled = false; btn.textContent = label;
        err.innerHTML = T.saveFailedHtml || T.saveFailed;
        err.hidden = false;
      }
      var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var to = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
      fetch(WAITLIST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: v, plan: currentPlan() }),
        signal: ctl ? ctl.signal : undefined
      }).then(function (res) {
        clearTimeout(to);
        if (res.ok) showOk(); else fail();
      }).catch(function () { clearTimeout(to); fail(); });
    });
  });
})();

// ---- Live network check: counts requests this page makes after it has loaded ----
(function () {
  var box = document.getElementById('netm');
  if (!box || !window.performance || !performance.getEntriesByType) return;
  var base = null;
  function draw() {
    if (base === null) return;
    var n = performance.getEntriesByType('resource').length - base;
    box.textContent = '';
    box.className = 'netm' + (n ? ' warn' : '');
    box.appendChild(document.createElement('i'));
    var t = document.createElement('span');
    t.textContent = n ? T.netSome(n) : T.netZero;
    var how = document.createElement('small');
    how.textContent = ' ' + T.netHow;
    t.appendChild(how);
    box.appendChild(t);
    box.hidden = false;
  }
  function start() { base = performance.getEntriesByType('resource').length; draw(); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  if ('PerformanceObserver' in window) {
    try { new PerformanceObserver(draw).observe({ type: 'resource' }); } catch (e) { /* older browsers: count stays as drawn */ }
  }
})();
