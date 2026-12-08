/* C-NET settings. Fill in the two values from Supabase: Project Settings > API (or "Connect").
   The anon/publishable key is meant to be public: the database rules (RLS) are what protect the data.
   NEVER put the service_role / secret key here. */
window.CNET_CONFIG = {
  supabaseUrl: "",        // e.g. "https://abcdefghijklmnop.supabase.co"
  supabaseAnonKey: "",    // the "anon" / "publishable" key
  captchaSiteKey: "",     // optional: Cloudflare Turnstile site key (recommended)
  googleEnabled: true,          // false hides the Google button
  allowSignupRequests: true     // true: people can ask to join and wait for your approval.
                                // false: no new accounts at all (you add users yourself in Supabase).
};
