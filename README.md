# GrabEat Website

The GrabEat website is the official web storefront, interactive product walkthrough, and pre-launch support hub for **GrabEat**—a campus food delivery platform that connects university students, campus kitchens, and delivery riders. Built with vanilla HTML, CSS, and JavaScript with zero external runtime frameworks, the site explains how campus meal ordering works, collects launch notification sign-ups, and answers visitor questions in real time directly in the browser.

---

## What GrabEat Does

GrabEat streamlines food ordering and delivery around university campuses through a three-sided workflow:

* **For Students:** Browse nearby campus kitchens, add meals to a cart, review the full meal, service, and delivery charges at checkout, pay online (with Monnify planned for payment processing), and meet a rider at a chosen hostel or campus drop-off point.
* **For Campus Kitchens & Vendors:** List daily menus, update kitchen availability online or offline, and confirm incoming student orders for preparation.
* **For Delivery Riders:** Collect confirmed meals from campus kitchens and deliver them to students at their selected campus meeting points.

Because GrabEat is preparing for launch, the website communicates pre-launch availability transparently—marking app store downloads as coming soon, collecting launch notification emails, and separating confirmed platform workflows from details still being finalized.

---

## What the Website Can Do

### 1. Interactive 3-Slide Hero & Synchronized App Preview
The landing page pairs three editorial panels (`Welcome`, `How it works`, and `Get the app`) with an interactive phone preview that updates its screen and accessible description as visitors navigate:

* **Multi-Input Slide Navigation:** Visitors can switch slides via the Previous/Next arrow buttons, pagination dots, keyboard `ArrowLeft` and `ArrowRight` keys, horizontal touch swipes on mobile devices, or in-page navigation links (`data-go`).
* **Hash-Based Deep Linking:** Active slides synchronize with the browser URL (`#home`, `#how-it-works`, `#about`, `#get-the-app`, and `#contact`) through `history.pushState` and `hashchange` listeners so sections can be bookmarked or shared directly.
* **Screen-Reader Status Announcements:** Changing slides updates a live region (`#slideStatus`) to announce the current slide position and title to assistive technologies.

### 2. Built-In Conversational Support Assistant (`GrabEatAnswers`)
The **Ask us anything** section includes a self-contained virtual support chat (`#ask-chat`) powered by `js/answers.js` and `js/app.js` that runs entirely in the visitor's browser tab without sending messages to an external server:

* **36-Topic Campus Knowledge Base:** Covers ordering steps, launch status, Android/iOS availability, campus and hostel coverage, menus and dietary checks, delivery fees, meal pricing, Monnify payments, failed transactions, order tracking, cancellations, refunds, student sign-ups, vendor onboarding, rider recruitment, and legal policies.
* **Typo Tolerance & Synonym Matching:** Normalizes punctuation and accents, maps domain synonyms (such as *dorm/hostel*, *courier/rider*, *canteen/kitchen*), and corrects single-character insertions, omissions, substitutions, or adjacent letter transpositions on words of five characters or longer.
* **Local Expression & Nigerian Pidgin Support:** Understands everyday campus phrasing and Nigerian Pidgin queries (such as *"wetin be grabeat"*, *"how e dey work"*, *"wetin i fit chop"*, *"abeg"*, and *"how i go pay"*) alongside standard English.
* **Conversational Memory & Follow-Ups:** Tracks the active topic across turns so visitors can ask short follow-ups like *"How much?"*, *"When?"*, *"Where?"*, *"As a rider"*, or *"Tell me more"* without repeating context.
* **Compound Question Splitting:** Splits multi-part questions joined by punctuation or conjunctions (for example, *"Which campuses do you serve and how much is delivery?"*) and answers each distinct topic in a single response.
* **Natural Typing Indicator & Guided Chips:** Displays an animated three-dot typing bubble scaled to response length (respecting `prefers-reduced-motion`), updates clickable follow-up suggestion chips after each reply, links relevant page sections and the configured support email, and provides a **Start over** button to reset the chat.

### 3. Dynamic App Store & Launch Waitlist Controls
Store badges, download copy, and launch notifications adapt automatically at runtime from `window.GRABEAT_CONFIG`:

* **Automatic Store Activation:** When `googlePlayUrl` or `appStoreUrl` is empty, the Google Play and App Store badges act as buttons that trigger a toast notification announcing that the app is coming soon. Once valid `https://` store links are added to `js/config.js`, the badges upgrade into external links and the download description updates automatically to reflect whether Android, iOS, or both platforms are available.
* **Launch Notification Modal:** Visitors can open the launch email signup dialog (`#launch-dialog`) from the hero and *How it works* panels to receive an email when GrabEat launches.

### 4. Configurable Contact & Social Channels
The footer and support tools dynamically wire up official communication channels from `window.GRABEAT_CONFIG`:

* **Email & Gmail Compose Integration:** Validates `contactEmail`, reveals the Gmail icon (`#gmail-contact`) opening a pre-addressed Gmail compose window, powers the **Contact information** button, and auto-links the support email address inside chat responses.
* **Social Profile Fallbacks:** Converts social icons (`[data-channel]` for Snapchat, Instagram, TikTok, LinkedIn, and WhatsApp) into external links when valid `https://` URLs are configured, or shows a toast notification directing visitors to email support when a profile is not yet linked.

### 5. Accessibility, Progressive Enhancement & Performance
The site is structured to remain fast, responsive, and accessible across devices and browser settings:

* **No-JavaScript Resilience:** Core FAQs remain readable in native `<details>`/`<summary>` accordions without JavaScript, the interactive chat stays hidden until initialized, and `@media (scripting: none)` rules keep mobile navigation links accessible when scripting is disabled.
* **Accessibility First:** Includes a skip-to-content link, high-contrast `:focus-visible` outlines, `aria-expanded` mobile menu controls, `Escape`-key menu dismissal, screen-reader-only speaker labels in the chat log, and `@media (prefers-reduced-motion: reduce)` overrides.
* **Fluid Responsive Design & Self-Hosted Fonts:** Uses CSS `clamp()` scaling from compact mobile screens (`24rem`) to widescreen viewports (`85rem`), paired with self-hosted `Fredoka` `.woff2` font files to avoid third-party font stylesheet latency.

---

## Project Structure

```text
grabeat-website/
├── index.html              # Main landing page (hero carousel, phone preview, FAQ & chat, launch modal, footer)
├── privacy.html            # Website privacy policy
├── terms.html              # Website terms of service
├── css/
│   ├── styles.css          # Theme tokens, layout grids, chat UI, animations, and @font-face declarations
│   └── phone.css           # Interactive iPhone mockup and screen scene styles
├── js/
│   ├── config.js           # Runtime configuration (store URLs, contact email, social links)
│   ├── answers.js          # Client-side NLP matcher, typo corrector, and 36-topic FAQ engine
│   ├── app.js              # Navigation, hero carousel, store/contact wiring, and chat UI controller
│   └── launch-signup.js    # Launch notification modal validation and submission handler
└── assets/
    ├── brand/              # Logos, favicon, and touch icon
    ├── food/               # Preview meal imagery
    └── fonts/              # Self-hosted Fredoka .woff2 font files
```

---

## Configuration

Store links and contact details are managed in `js/config.js` via `window.GRABEAT_CONFIG`:

```js
window.GRABEAT_CONFIG = {
  googlePlayUrl: '', // e.g. '[https://play.google.com/store/apps/details?id=](https://play.google.com/store/apps/details?id=)...'
  appStoreUrl: '',   // e.g. '[https://apps.apple.com/app/](https://apps.apple.com/app/)...'
  contactEmail: 'grabeat01@gmail.com',
  socialLinks: {
    snapchat: '',
    instagram: '',
    tiktok: '',
    linkedin: '',
    whatsapp: ''
  }
};
```

| Property | Type | Behavior When Empty / Unset | Behavior When Valid `https://` URL or Email |
| :--- | :--- | :--- | :--- |
| `googlePlayUrl` | `string` | Shows a "Coming soon" toast alert when clicked | Converts the Google Play badge into a live external link and updates download copy |
| `appStoreUrl` | `string` | Shows a "Coming soon" toast alert when clicked | Converts the App Store badge into a live external link and updates download copy |
| `contactEmail` | `string` | Hides the footer Gmail icon and points chat users to the Contact section | Enables Gmail compose links in the footer, Contact button, and chat replies |
| `socialLinks` | `object` | Displays a toast noting the channel is unlinked (and points to Gmail if set) | Turns each `[data-channel]` icon into an external link (`rel="noopener noreferrer"`) |

---

## Running & Deploying Locally

Because the site uses standard HTML, CSS, and vanilla JavaScript with no build step required, you can preview it locally using any static file server:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```

Open `http://localhost:8080` in your browser to test the slide carousel, responsive layouts, launch modal, and support chat. To deploy, upload the project root directory to any static hosting provider such as GitHub Pages, Cloudflare Pages, Netlify, or Vercel.
