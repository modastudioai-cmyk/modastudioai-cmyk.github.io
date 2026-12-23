/**
 * Public Pages intake config (safe to commit).
 * Do NOT embed STRATEGY_INTAKE_WEBHOOK_SECRET or any server secret here.
 *
 * SOFORTH_TURNSTILE_SITE_KEY is the public Cloudflare Turnstile site key.
 * MODA_* aliases remain so a cached page cannot lose the endpoint.
 */
window.SOFORTH_SUPABASE_FUNCTIONS_ORIGIN = 'https://tdlmogcmicqaiwurboyl.supabase.co';

window.SOFORTH_STRATEGY_INTAKE_ENDPOINT =
  'https://tdlmogcmicqaiwurboyl.supabase.co/functions/v1/strategy-intake-submit';

window.SOFORTH_TURNSTILE_SITE_KEY = '0x4AAAAAAE8agVfdWsjfIDh8';

window.MODA_SUPABASE_FUNCTIONS_ORIGIN = window.SOFORTH_SUPABASE_FUNCTIONS_ORIGIN;
window.MODA_STRATEGY_INTAKE_ENDPOINT = window.SOFORTH_STRATEGY_INTAKE_ENDPOINT;
window.MODA_TURNSTILE_SITE_KEY = window.SOFORTH_TURNSTILE_SITE_KEY;
