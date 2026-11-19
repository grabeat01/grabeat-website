# GrabEat — Landing Website

A polished, lightweight, responsive website based on the approved GrabEat landing-page mockup. **No framework installation is required.** It uses standard HTML, CSS and JavaScript, so it's easy to host and edit.

## Features

- The **exact GrabEat wordmark**, vector-traced from the supplied transparent logo, in transparent SVG format.
- Brand purple **`#7B18F8`** throughout the design.
- Three working slides: **Welcome**, **Our Aim & Operations**, and **Where to Get the App**.
- The realistic iPhone display changes to match each slide. Slide 1 contains only the GrabEat logo/name.
- Clickable slide arrows, pagination dots, top navigation, keyboard arrow keys, and mobile swipe support.
- Responsive desktop, tablet, and mobile layouts.
- Curved purple header, white hero, and **black regular website footer**.
- No partner section, forms, or partner links.
- Placeholder Play Store and App Store buttons clearly state **Coming Soon** and never pretend an unpublished app is downloadable.
- Draft privacy and terms pages clearly labeled for legal review.

## Open it

**Easy option:** Double-click `index.html`. Your browser opens the website.

**Recommended for local development:** Run this command in the project folder:

```bash
python -m http.server 5500
```

Open http://localhost:5500 in your browser. On Windows, if `python` is not recognized, try `py -m http.server 5500`.

## Change content

- Website structure: `index.html`
- Styles, colors and responsiveness: `css/styles.css`
- Slide text, phone mockups and slide behavior: `js/app.js`
- Download links and business contact: `js/config.js`
- Logo SVGs: `assets/grabeat-header.svg`, `assets/grabeat-phone.svg`, `assets/grabeat-footer.svg`, `assets/grabeat-original.svg`

### Add official app URLs

When GrabEat's mobile apps are published, edit `js/config.js`:

```js
window.GRABEAT_CONFIG = {
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=YOUR_REAL_PACKAGE',
  appStoreUrl: 'https://apps.apple.com/app/YOUR_REAL_APP',
  contactEmail: 'YOUR_VERIFIED_CONTACT_EMAIL',
};
```

**Do not publish invented URLs or contact details.** Currently the store buttons show a Coming Soon notification, and the contact button shows a notice until you configure verified contact information.

## Launch checklist

1. Verify the final copy, brand assets, logo colors and footer links.
2. Publish the Android and iOS apps and fill in the verified store URLs.
3. Add a verified contact address in `js/config.js`.
4. Replace the pre-launch draft `privacy.html` and `terms.html` with reviewed final legal pages (including any data collection from the actual app).
5. Connect a real domain, HTTPS, and hosting (Netlify, Vercel or any static host).
6. Test desktop and mobile devices, including Safari on iPhone and Chrome on Android.

## Technical note

This is a **real, working static website**, not a static picture. There is no backend or signup system, intentionally: GrabEat's website is designed to introduce the brand and direct customers to app downloads. No website data is sent to Supabase, and nothing here modifies the GrabEat mobile app.
