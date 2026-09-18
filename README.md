# Harrison Property Group — real estate starter

A plain HTML/CSS/JavaScript website for a real estate investor and landlord. No build system, npm packages, database, login, or payment processing. All listings and business content are samples.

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

The shared header/footer markup is repeated across HTML pages intentionally to keep this build-free. Update it across pages when changing navigation. `config.js` updates visible brand labels; also replace business names, service area, titles, descriptions, and about copy in HTML before launch. The sample `serviceArea` setting is provided for future use; current marketing copy is edited directly in HTML.

## Add a property

1. Put a real property photo in `assets/`, for example `maple-house.jpg`.
2. Open `assets/properties.js` and copy an existing object inside the array. Separate objects with commas.
3. Give it a unique URL-safe `id`, such as `maple-house`. Use `type: 'sale'` or `type: 'rent'`.
4. Set `featured: true` to include it on the homepage (three featured homes recommended).
5. Edit `address`, `city`, numeric `price`, `beds`, `baths`, `sqft`, `description`, and the `features` list. For rentals, price means monthly rent.
6. Set `image: 'assets/maple-house.jpg'` and write an accurate `alt` description.
7. Its detail link is automatically `property.html?id=maple-house`. No new HTML file is needed.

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

Replace the fictional listings, business copy, and illustrative photos; connect actual contact details and services; update demo notices after checking the integrations. Verify mobile navigation and each real listing. No inquiries are received and no rent payments can be collected until the external services are configured.

## Sample image credits

These stock photos do not depict the fictional addresses. They are illustrative and must be replaced with actual listing photos before advertising homes.

- `house-1.jpg`: Gonzz ., [Unsplash source](https://unsplash.com/photos/a-white-building-with-a-lot-of-windows-on-it-ndG1YdTQBOk)
- `house-2.jpg`: Fotografías inmobiliarias, [Unsplash source](https://unsplash.com/photos/a-white-house-with-a-green-lawn-in-front-of-it-LJhgmYcAVqU)
- `house-3.jpg`: Mariah Hewines, [Unsplash source](https://unsplash.com/es/fotos/una-casa-de-ladrillo-con-un-arbol-en-el-frente-rsR0510nLRg)

Photos are available under the [Unsplash License](https://unsplash.com/license).
