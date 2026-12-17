# Hushpaste Prompt Studio backend

Deploy this directory as a separate Cloudflare Worker on the Workers Free plan.
It uses the AI and LIMIT bindings in wrangler.jsonc. No provider key belongs in HTML, JavaScript, the repository or the chat. Do not enable a paid plan, overage billing, prompt logging or a paid AI gateway.

Run node --test from the repository root. Tests use fake inference responses.
After deployment check /health, then test both POST operations at /v1/prompt
with synthetic inputs and the production site origin. The health route checks
bindings only. Verify a live inference before enabling the cloud mode.

Activation requires a separate website update. Add a prompt-api meta tag
with the HTTPS endpoint to prompt/index.html, set that page's connect-src
to only the deployed origin and update the Prompt Studio privacy disclosure.
Keep the masking editor unchanged. Test that template mode makes no inference
requests. Remove the meta tag and restore connect-src 'none' to disable the UI.
