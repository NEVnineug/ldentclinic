# L’DENT Clinic: website redesign

A new version of [ldentclinic.com.ua](https://www.ldentclinic.com.ua/), a network of dental clinics in Lviv that specializes in bite correction.
It is a static, fully responsive multi-page site with no frameworks or runtime dependencies, built to turn visitors into appointment requests.

## Structure

| Page | Purpose |
|---|---|
| `index.html` | Main sales page: hero with the offer, directions, orthodontics, 3-question quiz, results, why us, prices, doctors, reviews, about, FAQ, addresses, final form |
| `services.html` | All 6 directions in detail, plus the full price list (`#prices`) |
| `orthodontics.html` | Landing page for the flagship direction: bite correction with braces and aligners |
| `doctors.html` | Doctors: filter by direction, experience, memberships, full training lists |
| `results.html` | Before/after photos and all 15 Google Maps reviews (verbatim, with screenshots of the originals) |
| `contacts.html` | 3 clinics, map, phones, hours, social links |
| `thanks.html`, `404.html`, `privacy.html` | Service pages |

## Development

```bash
node build.mjs            # builds the site into docs/
cd docs && python3 -m http.server 8000
```

- `src/data/site.mjs` holds all content: contacts, services, prices, doctors, FAQ. **Edit content here.**
- `src/data/reviews.json` holds the reviews, transcribed verbatim from Google Maps screenshots.
- `src/pages.mjs` holds the pages; `src/lib/*.mjs` holds the layout and sections.
- `src/assets/` holds the CSS, JS, fonts (Unbounded and Montserrat, OFL) and optimized WebP images.
- `docs/` is the built site, ready for GitHub Pages or any static hosting.

## Forms and analytics

- Forms send a `POST` to `thanks.php` (the original handler on the clinic's server) with the fields `name`, `phone`, `clinic`, `service`, `source`, `page` and the UTM parameters. On success the visitor is redirected to `thanks.html`.
- Data is sent and analytics are loaded **only on the `ldentclinic.com.ua` domain**. On preview domains (such as GitHub Pages) a form only shows the thank-you page in demo mode.
- The original tracking is kept: GTM `GTM-KTCT92GR`, Google Ads (lead and phone-call conversions), two Meta Pixels, the Binotel widget and Facebook domain verification. Scripts load lazily, after the first interaction or 2.5 seconds after page load.

## Content

All facts (services, prices, doctors, addresses, awards, offers) come from the original site. Nothing was invented.
The FAQ answers are built only from information published on the original site.
The privacy policy text should be reviewed and approved by the clinic.
