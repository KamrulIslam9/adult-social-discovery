# VibeX 18+ | Adult Social Community & Chat Discovery Platform

A modern, responsive, high-converting adult social discovery and live room web application designed for high mobile engagement and clean **Adsterra ad placement**.

---

## 🚀 Key Features

1. **18+ Age Gate Verification**:
   - Clean pop-up modal requiring user confirmation before entering the platform.
   - Saves age confirmation state in `localStorage`.
   - Links to Terms of Service, Privacy Policy, and 18 U.S.C. 2257 Compliance.

2. **Header & Responsive Navigation**:
   - Sticky header with logo, live search, favorites counter, and quick filter tabs (`🔥 All`, `📈 Trending`, `🟢 Online Now`, `✨ New Profiles`, `🔴 Live Rooms`, `👩‍❤️‍👨 Couples`, `👑 VIP`).
   - Mobile-first bottom navigation bar for quick handheld operation.

3. **Responsive Card Feed Grid**:
   - Displays 2 columns on mobile devices and 3–4 columns on tablet & desktop screens.
   - Status indicators (`LIVE`, `ONLINE`), age/location badges, tags, viewer counter, and primary call-to-action buttons (`Chat Now`, `Join Stream`).

4. **Interactive Profile Preview Modal**:
   - Clickable profiles launch a quick pop-up card with detailed bio, full image, and direct Smartlink action button.

5. **Favorites Bookmarking System**:
   - Saves favorite profiles locally with real-time badge updates.

---

## 💰 Adsterra Integration & Code Placement Guide

This website is pre-configured with dedicated containers and script hooks for **Adsterra ad formats**:

### 1. Smartlink / Direct Link Integration
- Open `app.js` and locate `window.AdsterraConfig`:
  ```javascript
  window.AdsterraConfig = {
      smartlinkUrl: "PASTE_YOUR_ADSTERRA_SMARTLINK_URL_HERE",
      enablePopunders: true,
      inFeedAdFrequency: 5
  };
  ```
- Any click on "Chat Now", "Join Stream", "Match", or sponsored buttons will trigger your Smartlink in a new tab.

### 2. Sticky Banners (320x50 Mobile / 728x90 Desktop)
- Open `index.html` and find `#adsterra-top-banner` and `#adsterra-bottom-banner`.
- Replace the fallback banner code with your Adsterra script or iframe code.

### 3. In-Feed Native Ads
- In `app.js`, native ad cards are injected into the grid automatically. You can paste your Adsterra Native Ad script directly into `renderFeed()` inside `app.js`.

### 4. Popunder & Social Bar
- In `index.html`, locate `<script id="adsterra-popunder-slot">` and `<script id="adsterra-socialbar-slot">` in the `<head>` section and paste your script tags.

---

## 📦 Deployment Instructions

### GitHub
```bash
git init
git add .
git commit -m "Initial commit of VibeX 18+ Web App"
gh repo create adult-social-discovery --public --source=. --remote=origin --push
```

### Vercel
```bash
vercel --prod --yes
```
