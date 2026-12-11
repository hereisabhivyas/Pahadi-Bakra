# Security and launch requirements

The public website contains no built-in backend, payment processor or authentication. No tokens or enquiry data are stored in localStorage. Zod, a honeypot, minimum submission time and cooldown improve form behaviour but are NOT server-side security controls.

## External Node / Express / MongoDB API

- Serve HTTPS only. Validate and sanitize all fields again; limit body size and apply rate limits by IP and account. Require privacy consent.
- Protect enquiry and admin reads with authenticated role checks; never expose personal data through public listing endpoints.
- Restrict CORS to production and approved preview origins. Do not use wildcard credentialed CORS.
- Use a real CAPTCHA and validate its token server-side before enabling Turnstile. The frontend fails closed when CAPTCHA is enabled but not integrated.
- Store secrets server-side, use least-privilege MongoDB accounts, maintain retention/deletion policies, and avoid logging message bodies or email addresses.
- Enquiry POST `/api/enquiries` must return `{ "success": true }` only after accepted delivery/persistence; return appropriate non-2xx responses on error.
- Secure future admin authentication with HttpOnly cookies, CSRF protection, session expiry and audited role enforcement. The current ProtectedRoute is only a placeholder, not authentication.

## Deploy headers

The provided `_headers` and `vercel.json` are templates for external hosting. Replace the API origin in CSP `connect-src` before deployment. Deploy a nonce-based CSP for TanStack hydration scripts when the host supports it; the static template permits inline scripts for framework hydration and should be hardened with nonces on the final server.

## Before launch

Owner must approve legal policies, company naming/address, photographs, rating values, social links, certifications, prices and cancellation rules. Obtain photo rights and genuine sponsor/client logos. Confirm external API delivery with a real enquiry and check accessibility and performance on production hosting. Never claim CAPTCHA, email delivery, Lighthouse scores or server security are verified by frontend tests alone.
