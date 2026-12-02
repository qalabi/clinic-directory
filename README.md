# Clinic directory demo

A small clinic directory: nearest clinic first, full price lists, direct contact links, in-page booking, and a free listing form for clinics. Plain HTML, CSS and JavaScript. No build step, no dependencies, no tracking.

Every clinic, price, phone number and email in it is fictional sample data. The phone numbers are in reserved test ranges and the emails use example.com.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page shell. Everything else is rendered into `#app`. |
| `style.css` | All styles. Palette: ice blue `#eef4f8`, navy ink `#14324a`, accent `#1b6ca8`. |
| `app.js` | Clinic data, views and routing. |
| `directory-hero.jpg` | The illustrative map image on the home page (1200x800, about 105 KB). |

All four files must sit in the same folder.

## Publish on GitHub Pages

1. Create a repository and put these four files in the root (or in `/docs`).
2. Repository Settings, Pages, Source: "Deploy from a branch", branch `main`, folder `/ (root)` or `/docs`.
3. The site appears at `https://<account>.github.io/<repo>/`.

Nothing else is needed: the routes are hash based (`#/`, `#/clinic/<slug>`, `#/join`, `#/thanks`), so links work on any static host and reload without a 404. The same folder also works on Netlify, Cloudflare Pages, Vercel or any web server.

Note that a Pages site is public. The content is demo data only, and the pages say so in several places, but the URL is open to anyone.

## What the form needs to work for real

Everything except receiving submissions already works with no server: field validation ("Still needed: clinic name, address, at least one contact, price list, consent"), the consent checkbox, and the confirmation page.

A static site cannot store a submission. Sending the clinic's details needs one of these, in order of effort:

1. **Google Apps Script into a Sheet, with an email alert.** Free, no third party brand on the form. Deploy a small script as a web app (`doPost` writes a row and calls `MailApp.sendEmail`), then post the form to that URL. This matches the plan of a sheet plus an email to the owner.
2. **A form service.** Formspree, Getform or Basin on a free tier. Fastest to set up; submissions arrive by email and are visible in their dashboard. Free tiers have a monthly limit and the service sees the data.
3. **A small backend** (Cloudflare Worker, Vercel function, or the VPS) if submissions should go into a database the site can read back later.

The only code change is the marked block in `submitJoin()` in `app.js`:

```js
fetch('https://your-form-endpoint', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form)
}).then(function () { location.hash = '#/thanks'; });
```

Until that is added, the form validates and shows the confirmation but sends nothing, which is what the demo says on the page.

### Worth adding before real clinics use it

- A spam guard on the endpoint (a honeypot field or a shared secret), because a public form gets bot submissions.
- A real address check, and a "we will confirm your details before listing" step, which the copy already promises.
- A privacy line naming who holds the submitted details and how to ask for removal.
