# Lawn & Care website

A responsive static website for a small, independently operated lawn and garden maintenance business in Perth, Western Australia.

## Main files
- `index.html` — homepage
- `services.html` — services overview
- `about.html` — about the business
- `gallery.html` — equipment photographs
- `contact.html` — quote enquiry form
- `styles.css` — shared styling for every page
- `app.js` — mobile navigation and quote-form behaviour
- `assets/` — logo and photographs

## Gallery layout
All gallery cards must be inside the same `<div class="equipment-grid">` element in `gallery.html`. The shared CSS controls the number of columns:
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column

Change the `.equipment-grid` rule in `styles.css` to adjust the layout. There are responsive overrides near the bottom of the file.

## Before publishing
1. Replace `REPLACE_WITH_BUSINESS_EMAIL` in `app.js` with the business email address.
2. Update the contact page details if a public phone number or service area is chosen.
3. Review every service and only advertise work currently offered and suitable.
4. Add genuine photos of equipment or completed work. Obtain permission before publishing customer-property photos.
5. Check the site on a phone and desktop.

## Contact form limitation
The form prepares a `mailto:` email. It does not send to a server or store enquiries. The visitor must have an email application configured and manually send the message.

## Run locally
From this folder, run `py -m http.server 8000` and visit `http://localhost:8000`.

## Design and privacy
The website describes Lawn & Care as independently operated by one person. It does not publish a home address or invented testimonials.


## Electric equipment wording
The site explains that electric tools are generally quieter than comparable petrol-powered tools, without promising silent operation. It describes careful use, following manufacturer instructions, and appropriate protective equipment without publishing detailed operating instructions.

## Service-page backgrounds
Each individual service page has a softly overlaid background photo selected from the existing assets folder. Update the `--service-image` URL on the relevant page if you replace a photograph.
