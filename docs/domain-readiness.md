# Website and Domain Readiness

## Current public structure
- `asksoforth.com` → public marketing website on GitHub Pages
- `ops.asksoforth.com` → operator application on Vercel
- Client delivery stays in the Soforth Portal

## Where Code Changes Stop
Code updates handle:
- Content and label consistency
- Routing assumptions in front-end code
- Environment-based URL configuration

Code updates do **not** complete:
- DNS provisioning
- SSL certificate issuance
- Subdomain hosting attachment
- Redirect policy setup

## GitHub Pages notes
- `CNAME` is `asksoforth.com`
- Public contact is `hello@asksoforth.com`
- Do not merge or deploy without founder approval
