# Sai Balaji — Full Stack Developer portfolio

React + Vite, plain CSS and JavaScript, Lucide icons. Node.js 22 recommended.

## Run locally

```bash
npm install
npm run dev
```
Open the local URL printed by Vite. Production: `npm run build`, then `npm run preview`.

## Personalize before publishing

Edit `src/data.js`: set `profile.photo` to `/profile.png` after adding your real professional photo to `public/`; enter your actual email, GitHub and LinkedIn URLs. Set each project's `github` and `live` URLs. Empty links intentionally show TBD, with no fake links. The project card artwork is illustrative; the sample demos are client-side and are not your original projects. Forensics technologies were not provided, so no technology claims were invented.

The resume in `public/` is the original PDF supplied by Sai Balaji. Both resume download buttons use this file. Verify all personal details before publishing.

## Contact form

The form validates fields and posts JSON (`name`, `email`, `message`) to `profile.contactEndpoint` when configured. For example, create a Formspree form, verify your email and paste your actual endpoint in `src/data.js`. Alternatively configure your own server endpoint with CORS, validation, rate limiting and email delivery. Never put private credentials in frontend code. With only `profile.email` configured, the form opens the visitor's email client instead. Without either, it explicitly reports that no message was sent. Test delivery with your own email before publishing.

## Deploy on Vercel

Push this folder to a new GitHub repository. Import that repository in Vercel, select Vite, use `npm run build`, output `dist`, and deploy. Copy the actual deployment URL to your GitHub profile and resume. No server is required for the sample demos; sending email needs a configured external service or backend.

## Manual QA checklist
- Desktop/tablet/mobile layout; no horizontal overflow; mobile navigation opens and closes.
- Keyboard navigation, focus indicators, reduced-motion settings and accessible dialog Escape dismissal.
- E-commerce search, cart addition and clearing; jobs search and application state; user create/edit/delete; sample activity search.
- Download resume; check configured external links; confirm unknown links remain disabled.
- Contact: invalid email rejected; blank fields rejected; unconfigured form reports not sent; configured endpoint success and failure responses; verify receipt independently.

## Files
`index.html`, `package.json`, `vite.config.js`, `.gitignore`, `src/main.jsx`, `src/App.jsx`, `src/data.js`, `src/styles.css`, `public/favicon.svg`, `public/Sai-Balaji-Resume.pdf`, `README.md`.

## Profile update
The supplied photo, GitHub profile and email are configured. The contact form opens the visitor’s email app until a contact endpoint is provided. LinkedIn and the E-Commerce live site are configured using supplied URLs. Individual repository URLs and other live project URLs remain unconfigured.

## V5 motion upgrade
CSS-only ambient effects, floating terminal, scroll progress, reveal animations and hover effects. Reduced-motion preferences are respected. Java and Spring Boot removed from displayed skills. Original photo retained until a replacement is supplied.
