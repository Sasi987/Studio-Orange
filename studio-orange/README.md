# Studio Orange — React JSX frontend

Use Node.js 20 or newer. Run `npm install`, then `npm run dev`. Use `npm run build` to create the production build and `npm run preview` to preview it.

## Project structure

- `src/main.jsx` mounts the app inside the single `BrowserRouter`.
- `src/App.jsx` maps client-side routes and assembles the homepage from components in `src/components/`.
- Each page section has its own folder containing its JSX and CSS files.
- Reusable UI components are in `src/components/shared/`.
- The WhatsApp booking form is in `src/components/BookingForm/`.
- Route pages are in `src/pages/`; wedding and baby category pages share a template.
- Global styles, theme variables, typography, and shared layout utilities are in `src/styles.css`.
- Editable navigation routes and categories are in `src/data/navigationData.js`.
- Approved site details and editable collection/media data are in `src/data/siteData.js`.
- Put image files in `public/images/` and videos in `public/videos/`; reference them with root-relative paths such as `/images/example.webp` and `/videos/example.mp4`.

## Client-side routes

- Weddings: `/weddings` and `/weddings/:category`
- Baby photography: `/baby-photography` and `/baby-photography/:category`
- Gallery: `/gallery` and `/gallery/:category`
- Destination enquiries: `/destination-weddings` and `/destination-weddings/:destination`
- About, latest shoots, Monthly Rewind, Best of 2026, blogs, locations, careers, shop, and booking: `/about`, `/latest-shoots`, `/monthly-rewind`, `/best-of-2026`, `/blogs`, `/locations`, `/careers`, `/shop`, and `/booking`

Gallery categories and routes are maintained in `src/data/navigationData.js`. Add approved original images to a category's `images` list to populate its gallery and enable image previews.

No local image or video files, approved product listings, or confirmed career vacancies were present when these pages were added. The pages keep those details clearly pending rather than inventing them. Booking and career forms prepare an encoded WhatsApp message; the visitor must review and send it in WhatsApp. This frontend does not confirm bookings or job applications and has no backend.

Fonts load from Google Fonts with local system fallbacks.
