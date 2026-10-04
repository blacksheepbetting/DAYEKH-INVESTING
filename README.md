# Dayekh Property Group — real estate starter

A plain HTML/CSS/JavaScript website for a real estate investor and landlord. No build system, npm packages, database, login, or payment processing. Property listings, photos, contact information, hours, and payment methods were incorporated from the owner-supplied Spanish document on October 4, 2026. Website copy is in English.

## Preview

Open `index.html` in your browser. Alternatively, from this folder run `python3 -m http.server 8080`, then visit http://localhost:8080.

## What to edit

| File | Purpose |
| --- | --- |
| `assets/properties.js` | All property records, prices, descriptions, photos, features, and featured-home selection |
| `assets/config.js` | Business name, contact email/phone, external resident portal URLs, and lead form endpoint |
| `assets/styles.css` | Colors (at the top), typography, spacing, and mobile layout |
| `index.html` | Homepage, hero image, about copy, and contact section |
| `properties.html` | Listing page; `?type=sale` and `?type=rent` select categories |
| `property.html` | Shared property detail template; `assets/app.js` renders each record |
| `sell.html` | Seller inquiry form and consent wording |
| `residents.html` | Resident resource descriptions and fallback portal links |
| `assets/app.js` | Shared display logic, navigation, form submission, portal behavior |
| `404.html` | Missing-page fallback |
| `faq.html` | Rental, sale, payment, and office-hour FAQs |

The shared header/footer markup is repeated across HTML pages intentionally to keep this build-free. Update it across pages when changing navigation. `config.js` updates visible brand labels; also replace business names, service area, titles, descriptions, and about copy in HTML before launch. The sample `serviceArea` setting is provided for future use; current marketing copy is edited directly in HTML.

## Add a property

1. Put a real property photo in `assets/`, for example `maple-house.jpg`.
2. Open `assets/properties.js` and copy an existing object inside the array. Separate objects with commas.
3. Give it a unique URL-safe `id`, such as `maple-house`. Use `type: 'sale'` or `type: 'rent'`.
4. Set `featured: true` to include it on the homepage (three featured homes recommended).
5. Edit `address`, `city`, numeric `price`, `beds`, `baths`, `sqft`, `description`, and the `features` list. For rentals, price means monthly rent.
6. Set `image: 'assets/maple-house.jpg'` and write an accurate `alt` description.
7. Add a `gallery` array of `{src, alt}` objects for additional photos. Use `null` for unknown price, beds, baths, or square footage. Use `kind: 'land'` for a land listing.
8. Its detail link is automatically `property.html?id=maple-house`. No new HTML file is needed.

Remove a record to remove the listing; old detail links display a helpful not-found state. Keep records in your preferred display order. This client-rendered starter is best for a small portfolio; search indexing of individual homes may warrant generated static detail pages later.

## Connect resident services

In `assets/config.js`, replace the four `portal` URLs with the actual HTTPS links supplied by your property-management provider. You may use the same sign-in URL for multiple buttons. Residents authenticate and pay on that provider's website. Placeholder links show an explanatory message instead of sending residents to a fake payment screen. Update fallback links and demo wording in `residents.html` when going live.

Never put resident information, passwords, secret API keys, or lease files in this public repository. There is deliberately no payment handling or resident authentication here.

## Connect the seller form

The default form validates required fields, then explains that nothing was sent or saved. To activate it:

1. Create an endpoint with a hosted form service that accepts browser `POST` submissions using `FormData` and returns a successful HTTP status (2xx). It must support cross-origin requests from your domain and an `Accept: application/json` header.
2. Paste its public HTTPS endpoint into `leadEndpoint` in `assets/config.js`. No secret keys belong here.
3. Configure the provider's recipient address, spam protection, and domain restrictions. Set `email` and `phone` in the same config file.
4. Add an appropriate privacy notice describing the recipient/provider and handling of submissions. Adjust the consent language to your actual process.
5. Test a real inquiry and confirm it reaches the intended inbox before removing demo text. The form preserves entries if sending fails; it clears them only after a successful response.

## Upload to GitHub

1. Create an empty GitHub repository.
2. Choose **Add file → Upload files**.
3. Upload the contents of this folder, including `assets/`, with `index.html` at the repository root. Upload the extracted files, not the ZIP itself.
4. Commit the files to `main`.

## Publish on Cloudflare Pages

Connect the GitHub repository using Cloudflare Pages' Git integration. Use:

- Production branch: `main`
- Framework preset: None
- Build command: `exit 0`
- Build output directory: `.` (the repository root containing `index.html`)
- Root directory: leave blank when these files are at the repository root

Deploy, then test each page and form/portal link. Future GitHub commits trigger updates through the integration. Source is available in the DAYEKH-INVESTING GitHub repository. Cloudflare deployment still needs to be connected in your account.

References: [Cloudflare static HTML deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) and [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/).

## Before launch

Confirm current availability and the source details noted below; connect resident services and the seller form endpoint. Phone and email links are active. The preview form does not send inquiries, and this website does not process payments.

### Owner details to confirm

- Company relationship: the document names COMERCIAL TRIPOL US CA LLC; the site retains Dayekh Property Group branding and uses the supplied contact details.
- Inverness: heading says 4 bathrooms, narrative says 3 full + 1 half. The site uses 3.5. Source area figures (280 m² and 3,082 sq ft) conflict; the site uses approximately 3,082 sq ft with a confirmation note.
- Confirm the spelling of 115 W Chestnuet Street. Typed rent is $1,299; the source flyer shows a different range.
- Samoa Street has no supplied price or lot dimensions.
- Office days/time zone, move-in dates, deposits, utilities, pets, and credit requirements are unspecified. FAQ answers refer visitors to Pete for these details.
- Spanish flyers and the Tripol logo are excluded from the English pages pending branding/price clarification; standalone property photos, the floor plan, and the location image are in the galleries.

## Property photographs

The active website uses the property photos embedded in the owner-supplied Word document, grouped by their surrounding property headings. Original sample stock photos have been removed.
