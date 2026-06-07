# 🏋️ Titan Fitness Gym — Premium Business Website

> A fully responsive, production-grade gym website built with pure HTML, CSS, and JavaScript. Designed for a local fitness business internship project — premium enough to showcase on LinkedIn, GitHub, and pitch to real clients.

![Titan Fitness Gym](https://img.shields.io/badge/Status-Live%20Ready-brightgreen?style=flat-square)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Ready-blue?style=flat-square&logo=github)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Sections](#-sections)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Getting Started](#-getting-started)
- [How to Host on GitHub Pages](#-how-to-host-on-github-pages)
- [JavaScript Features Explained](#-javascript-features-explained)
- [Customisation Guide](#-customisation-guide)
- [Business Pitch](#-business-pitch)
- [Credits](#-credits)

---

## 🌟 Overview

**Titan Fitness Gym** is a premium dark-themed gym website for a fictional (but realistic) local gym based in Hyderabad, India. It was built as an internship/portfolio project with the goal of looking and functioning like a real client deliverable — not a college assignment.

The design uses a **Black + Red/Amber neon** aesthetic, Bebas Neue display typography, and a grid-based responsive layout that works flawlessly on all screen sizes.

---

## 🔗 Live Demo

> After deploying to GitHub Pages, replace this with your URL:

```
https://yourusername.github.io/titan-fitness-gym
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎬 Page Loader | Animated loading bar with gym branding |
| 📌 Sticky Navbar | Blur-on-scroll, active section highlighting |
| 🍔 Hamburger Menu | Fully functional mobile slide-out menu |
| 🔢 Counter Animation | Hero stats count up on load (1200+ members, etc.) |
| 🌊 Scroll Reveal | Elements animate in as you scroll down |
| 💰 Plan Toggle | Monthly/Yearly pricing switch with 20% savings |
| 🧮 BMI Calculator | Metric & Imperial, colour-coded result with animation |
| 🎠 Testimonials Slider | Auto-advancing carousel with dots, prev/next buttons |
| 🖼️ Gallery Lightbox | Click any gallery image to open a full-screen viewer |
| ✅ Form Validation | Real-time JS validation with error messages |
| 💬 WhatsApp Button | Floating button with pre-filled message |
| ⬆️ Scroll to Top | Appears after scrolling 400px |
| 🗺️ Google Maps Embed | Embedded location map in contact section |
| 📱 Fully Responsive | Mobile (320px) → Desktop (1440px+) |
| 🔍 SEO Meta Tags | Title, description, keywords, Open Graph |

---

## 📄 Sections

1. **Hero** — Full-screen with tagline, CTA buttons, and animated statistics
2. **About Us** — Gym story, mission, vision, floating image cards
3. **Why Choose Us** — 6 feature cards (trainers, equipment, nutrition, etc.)
4. **Membership Plans** — 3 pricing tiers with monthly/yearly toggle
5. **Trainers** — 4 trainer profile cards with hover overlays
6. **BMI Calculator** — Interactive tool with metric/imperial toggle
7. **Transformations** — Before/after success story cards
8. **Testimonials** — Auto-sliding customer review carousel
9. **Gallery** — Masonry grid with lightbox on click
10. **Contact** — Info panel, Google Maps, and contact form
11. **Footer** — Quick links, services, social media, contact details

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup, accessibility attributes, SEO meta tags
- **CSS3** — Custom properties (variables), Flexbox, CSS Grid, animations
- **Vanilla JavaScript (ES6+)** — No frameworks, no dependencies
- **Google Fonts** — Bebas Neue (display), Barlow Condensed, Barlow
- **Font Awesome 6** — All icons via CDN
- **Unsplash** — Placeholder images (free to use)

> ⚡ Zero npm. Zero build tools. Open `index.html` and it just works.

---

## 📁 Folder Structure

```
TitanFitnessGym/
│
├── index.html      # All 14 sections + semantic structure
├── style.css       # 900+ lines: variables, layout, animations, responsive
├── script.js       # 400+ lines: all JS features with comments
└── README.md       # This file
```

For a production project, you could extend this to:

```
TitanFitnessGym/
│
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── (local images)
└── README.md
```

---

## 🚀 Getting Started

### Option 1 — Open Directly (Quickest)
1. Download or clone the project
2. Double-click `index.html`
3. It opens in your browser — no server needed

### Option 2 — VS Code Live Server (Recommended for Development)
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Open the project folder in VS Code
3. Right-click `index.html` → **Open with Live Server**
4. Auto-reloads on every save

### Option 3 — Python Local Server
```bash
# Navigate to the project folder
cd TitanFitnessGym

# Python 3
python -m http.server 5500

# Then open: http://localhost:5500
```

---

## 🌐 How to Host on GitHub Pages

**Step 1 — Create a GitHub Repository**
```
Repository name: titan-fitness-gym   (or any name you like)
Visibility: Public
```

**Step 2 — Upload Files**

Option A (GitHub Web UI):
1. Open your new repository
2. Click **Add file → Upload files**
3. Drag and drop `index.html`, `style.css`, `script.js`, `README.md`
4. Commit changes

Option B (Git CLI):
```bash
git init
git add .
git commit -m "Initial commit: Titan Fitness Gym website"
git branch -M main
git remote add origin https://github.com/yourusername/titan-fitness-gym.git
git push -u origin main
```

**Step 3 — Enable GitHub Pages**
1. Go to your repository → **Settings**
2. Scroll to **Pages** (left sidebar)
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Click **Save**
5. Wait ~60 seconds, then visit:

```
https://yourusername.github.io/titan-fitness-gym
```

> ✅ Your site is now live and publicly accessible!

---

## 🧠 JavaScript Features Explained

### 1. Page Loader
Runs on `window.load`. A CSS animation fills the loading bar, then the overlay fades out and counter animations begin.

### 2. Navbar Scroll Behaviour
`window.scroll` listener checks `scrollY > 50` to add the `.scrolled` class (adds backdrop blur). Also loops through all `<section>` elements to find which one is in view and highlights the matching nav link.

### 3. Scroll Reveal
Uses `IntersectionObserver` with a `0.12` threshold. Elements with `.reveal` become `.visible` when 12% of the element enters the viewport. Grid children get staggered delays (80ms apart).

### 4. BMI Calculator
Reads weight/height inputs, converts imperial to metric if needed, calculates `weight / height²`, and maps the result to WHO categories. The result ring animates from 0 to the final number.

### 5. Testimonials Slider
Cards are laid out in a `flexbox` row. `goToSlide(idx)` translates the row left/right using `translateX`. Dots are generated dynamically. Auto-advances every 5 seconds, pauses on hover.

### 6. Form Validation
On submit, checks: name length ≥ 2, email matches regex, phone matches regex. Displays red error messages under each field. On success, hides the form and shows a success state.

### 7. Gallery Lightbox
Click listener on each `.gallery-item` dynamically creates a full-screen overlay `div`, inserts the clicked image, and removes itself on click or `Escape` key.

---

## 🎨 Customisation Guide

### Change Gym Name
Search and replace `Titan Fitness` with your gym name across all 3 files.

### Change Colours
All colours are defined as CSS variables at the top of `style.css`:
```css
:root {
  --red:   #e63030;   /* Primary accent — change to any colour */
  --amber: #f59e0b;   /* Secondary accent */
  --bg:    #0a0a0a;   /* Page background */
}
```

### Change Pricing
Find the `.plan-card` sections in `index.html` and update the `monthly-price` and `yearly-price` spans.

### Change Phone / WhatsApp Number
1. In `index.html`, update all instances of `+91 98765 43210`
2. Update the WhatsApp href: `https://wa.me/91XXXXXXXXXX?text=...`

### Replace Placeholder Images
Swap any `https://images.unsplash.com/...` URL with your own image path:
```html
<img src="assets/images/gym-interior.jpg" alt="Gym Interior" />
```

### Connect the Contact Form to a Real Backend
Replace the `await new Promise(...)` in `script.js` with a real `fetch()` call to your backend or a service like [Formspree](https://formspree.io):
```javascript
const response = await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: fname, email, phone })
});
```

---

## 💼 Business Pitch

> **Why does this gym need a website like this?**

A professional website is the highest-ROI digital asset a local gym can invest in. Here's why:

- **Lead Generation** — The BMI calculator and contact form capture potential members' details 24/7, even when the gym is closed.
- **Trust & Credibility** — Testimonials, trainer profiles, and transformation stories build social proof before a prospect even walks through the door.
- **Membership Conversion** — The clear 3-tier pricing page answers the #1 question prospects have ("how much does it cost?") and directs them straight to WhatsApp for instant inquiry.
- **SEO Visibility** — Proper meta tags and semantic HTML help the gym rank in Google searches like *"gym near Jubilee Hills"* or *"fitness center Hyderabad"*.
- **Mobile-First Audience** — Over 70% of local searches happen on mobile. This site is built mobile-first, ensuring zero drop-off from phone users.

> Gyms with professional websites report **35–60% more online membership inquiries** compared to those relying solely on word-of-mouth or social media bios.

---

## 👏 Credits

| Resource | Usage |
|---|---|
| [Google Fonts](https://fonts.google.com) | Bebas Neue, Barlow Condensed, Barlow |
| [Font Awesome 6](https://fontawesome.com) | All icons |
| [Unsplash](https://unsplash.com) | Free placeholder photography |
| [Pravatar](https://pravatar.cc) | Testimonial avatar placeholders |
| [Google Maps Embed](https://maps.google.com) | Location map |

---

## 📃 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

Feel free to use it as a template for client projects, portfolio pieces, or internship submissions. A credit or star ⭐ on the repo is always appreciated!

---

<p align="center">
  Built with 💪 for Champions &nbsp;|&nbsp; Titan Fitness Gym &copy; 2024
</p>
