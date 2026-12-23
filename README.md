# ROMANDEWI Beauty, Spa & Wellness website

A static website in English and Bahasa Malaysia, made with plain HTML, CSS and JavaScript.
It needs only [Node.js](https://nodejs.org) 18 or newer to build. There are no packages to install.

## Run it

```powershell
node build.js
```
```powershell
node serve.js
```
Then open http://localhost:4321/. The built site is in `dist/`, which is the folder you upload to your host.

### Test the booking forms safely
```powershell
node build.js --test
```
```powershell
node serve.js --test
```
This builds a **local test copy** in `.test-build/` with a fake WhatsApp number (60000000000) and a
mock form service at `/__mock/web3forms`. The mock never sends email. Use a name containing
`fail` to see the error message, or `slow` to see the "Sending…" state. **Never upload `.test-build`.**

### See the design with sample review cards
```powershell
node build.js --demo
```
```powershell
node serve.js --demo
```
This builds `.demo-build/`, where the review cards are clearly marked **Sample**. **Never upload `.demo-build`.**

## The one file to edit: `site.config.js`

Everything that changes lives there: business details, WhatsApp, booking link, Web3Forms key,
opening hours, address, website address and the menu. Leave anything unconfirmed as `null`.
Empty values are **hidden** from customers, and the site shows "coming soon" wording instead.
After any change, run `node build.js` again and re-upload `dist/`.

The build stops with an error if a 120-minute price isn't the 90-minute price + RM20.

| Setting | What it switches on |
|---|---|
| `business.phone`, `business.email` | Contact links on the Visit page, homepage and footer |
| `business.address` (all four parts) | Address on the Visit page, plus Google `DaySpa` structured data (also needs a phone or `site.url`) |
| `business.openingHours` | Hours on the Visit page and in structured data |
| `business.mapUrl`, `parking`, `directions` | Map button and visit notes |
| `booking.whatsappNumber` | "WhatsApp" booking option (opens a draft that the guest sends themselves) |
| `booking.web3formsAccessKey` | The email booking request form |
| `booking.bookingUrl` | A "Book online" button to a real booking provider |
| `site.url` | `sitemap.xml`, canonical and language links, social share image |
| `site.hostingProvider` | Names your host in the privacy notice |
| `site.colorScheme` | Colours for the whole site: `burgundy`, `rose`, `forest` or `cocoa` |
| `reviews.items` | Real guest reviews (homepage slider and Reviews page). Until you add some, the site shows an honest "guest book is open" panel. Use guests' exact words and get their permission |
| `reviews.writeUrl` | A "Write a review" button, for example your Google review link |
| `gallery.photos` | Your own photos, shown first in the gallery. Put the files in `src/assets/photos/` |
| `site.privacyUpdated` | The "last updated" date on the privacy notice |

The privacy notice (EN and BM) rewrites itself to describe **only the contact methods that are switched on**.

## Pages
Each page exists in English (`/en/`) and Bahasa Malaysia (`/ms/`): home, treatments, four treatment pages, about,
gallery, reviews, journal and its three articles, visit, FAQ, booking and privacy.
Share buttons on articles are ordinary links to WhatsApp and Facebook. No tracking code loads.

## Pictures
The pictures are original illustrations made for this site. They are **not** photos of ROMANDEWI, and the site says so.
- Rounder or squarer corners: change `--soft` near the end of `src/assets/styles.css`.
- Make them again (needs Blender): run `tools/render_scenes.py`, then `python tools/make_images.py <folder>` (needs Pillow).

## Check before uploading
```powershell
node tools/check.js dist
```
This looks for broken links and pictures, wrong prices, missing labels and leftover placeholder text.

## How booking works

1. The guest picks a massage and 60, 90 or 120 minutes. The price shows straight away.
2. They enter a **preferred** date and time. This is clearly labelled as a request, not a reserved slot, because there is no live availability.
3. They choose how to send it:
   - **WhatsApp:** opens WhatsApp with a message containing only the treatment, duration, price and preferred date and time. Nothing is sent until the guest presses Send. The site doesn't receive their number. They can share a callback number in the chat.
   - **Request form (Web3Forms):** collects name, phone and/or email, an optional short note (with a warning not to include health details), and a privacy tick box. The site says "Request sent" **only** when Web3Forms replies with success. Otherwise it says the request was not sent.
   - **Booking link:** sends guests to your provider, which handles real availability and confirmation.
4. Every route says the booking is **pending until ROMANDEWI confirms it**, and that payment, deposit and cancellation terms haven't been published.

If nothing is configured, the booking page says that online requests are not open yet.

## Setting up the Web3Forms request form

1. Create a Web3Forms account **using the business inbox** that should receive requests. Web3Forms sends submissions to the email address linked to the access key.
2. Copy the **access key** into `booking.web3formsAccessKey`, then run `node build.js`. The key is public by design. Never put any other key (such as a Web3Forms Submissions API `w3f_live_…` key) in this site.
3. In the Web3Forms dashboard, check the data/storage and spam settings and choose the shortest retention it offers.
   Its docs say it doesn't store submissions and deletes server logs periodically. Its paid "Submissions API" describes stored submissions, so check what applies to your plan. Its servers are in the US.
   If anything you find differs from the privacy notice wording, update the text in `src/content/en.js` and `src/content/ms.js`.
4. **Spam:** the form includes Web3Forms' hidden `botcheck` trap field. Web3Forms now marks this method as less effective than a captcha. hCaptcha or Cloudflare Turnstile would add a third-party script and need a privacy notice update. "Restrict to domain" is a paid feature.
5. **Owner alerts:** you'll receive each request as an email. To be alerted on your phone, turn on notifications for that inbox in your phone's email app (e.g. Gmail). The site doesn't send SMS or push notifications itself.
6. Send yourself one real test request after going live, using made-up details.

## Before launch: still to provide
- WhatsApp number and/or Web3Forms access key and/or booking link (needed before anyone can send a request)
- Address, opening hours, phone, public email, map link, parking/directions
- Final domain (`site.url`) and hosting provider
- Payment, deposit and cancellation terms, if you want them published
- Confirm the privacy notice's "Keeping and sharing your information" section. It says details are used only for bookings, aren't sold or used for marketing, and are kept only as long as needed. Change it if that's not how you work.
- Real logo file and real, authorised photos (optional). The menu photo was deliberately not used.
- Treatment descriptions beyond the service names (optional; the current ones stick to what the names say)

## Client preview on GitHub Pages
```powershell
node build.js --github romandewi-website
```
This builds `docs/`, which GitHub Pages shows as a website. Commit and push it to update the link.
The preview asks search engines not to list it. For the real launch, upload `dist/` instead.

## Hosting
Upload `dist/` to any static host (Netlify, Cloudflare Pages, GitHub Pages, cPanel…). The site uses
paths that start at the domain root (`/assets/…`), so host it at the root of a domain or subdomain.
`404.html` is used by most hosts automatically.

## Files
- `site.config.js`: business details and integrations
- `src/content/en.js`, `src/content/ms.js`: wording for booking, FAQ, about, visit and privacy
- `src/content/extra.js`: wording for the slider, treatment pages, gallery, reviews and journal, in both languages
- `src/pages.js`: page layouts
- `tools/`: picture making and the checker
- `src/assets/`: styles, script, favicon, social share image
- `build.js`: generates `dist/`; `serve.js`: local preview server
- `reference/`: the original printed menu (reference only, not published)
