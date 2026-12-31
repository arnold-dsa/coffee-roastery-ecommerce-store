# ☕ Bean Boutique – Coffee Roastery E‑Commerce Store

> *Sourced with heart. Brewed with soul.*

A boutique coffee roastery e‑commerce website, built as a **Level 4 Diploma in Computing (NCC)** project and now being grown from a static front end into a **full‑stack, fully functional web application**.

🔗 **Live site:** https://arnold-dsa.github.io/coffee-roastery-ecommerce-store/

![Status](https://img.shields.io/badge/status-front--end%20complete-brightgreen)
![Next](https://img.shields.io/badge/next-back--end%20development-orange)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JavaScript%20%7C%20jQuery-blue)
[![Live Demo](https://img.shields.io/badge/live-demo-success)](https://arnold-dsa.github.io/coffee-roastery-ecommerce-store/)

---

## 📍 Project Status

| Phase | Description | Status |
|------:|-------------|:------:|
| 1 | Front‑end build (HTML, CSS, JavaScript) | ✅ Complete |
| 2 | Clean‑up, planning and system design | 🔜 Next |
| 3 | Back‑end, database and API | ⏳ Planned |
| 4 | Authentication, orders, admin and security | ⏳ Planned |
| 5 | Testing, deployment and documentation | ⏳ Planned |

➡️ See the full, detailed plan in **[ROADMAP.md](./ROADMAP.md)**.

> **Heads‑up for visitors:** the site currently runs entirely in the browser. Products are hard‑coded, the cart lives in `localStorage`, and forms (login, register, contact, checkout) do not send data anywhere yet. Turning all of that into real functionality is exactly what this repository is about.

---

## 🧭 About

**Bean Boutique** is a fictional small‑batch coffee roastery. Customers can browse coffee blends and brewing equipment, add items to a basket, view subscription plans, and find out about tasting and brewing events.

The project started as coursework and is now my learning playground: each new feature is built by applying concepts from the modules in the NCC Level 4 Diploma in Computing _(Algorithms and Mathematical Concepts for Computing, Computer Networks, Computer Systems, Databases, Front End Web Development, Object Oriented System Analysis and Design, Software Engineering, Designing and Developing Object-Oriented Computer Programmes)._

---

## ✨ Current Features (Front End)

- **Home page** with animated hero section, auto‑playing image slider with dot indicators, feature sections and a newsletter pop‑up modal
- **Our Coffee** – product grid with **Isotope** filtering (All / Dark Roast / Medium Roast / Ethiopian) and an animated search placeholder powered by **Typed.js** _(the filter buttons and search are visual only for now – see Known Limitations)_
- **Brew Gear** – brewing equipment catalogue
- **Shopping basket** – add items, increase/decrease quantity, remove at zero, live subtotal and total, item counter badge and "added" toast notification (persisted with `localStorage`)
- **Special Offers** – three‑tier subscription pricing table (The Taster, The Connoisseur, The Roaster's Elite)
- **Events** – Coffee Tasting 101, Brewing for Beginners and Meet the Roaster, with links to registration
- **Register / Login / Contact forms** with HTML5 validation (UI only for now)
- **Responsive layout** with a mobile slide‑in sidebar navigation
- **Accessibility touches** – ARIA attributes on the menu toggle, `inert` handling for the hidden mobile nav, alt text on images
- **Scroll animations** using **AOS**
- **Validated code** – HTML checked with the W3C Nu HTML Checker and CSS with the W3C CSS Validator (reports are in [`/validation`](./validation))

---

## 🛠️ Tech Stack

**Today**

- HTML5, CSS3 (custom styles, Flexbox/Grid, media queries)
- JavaScript (ES6) and jQuery
- Libraries: [AOS](https://michalsnik.github.io/aos/), [Isotope](https://isotope.metafizzy.co/), [Typed.js](https://github.com/mattboldt/typed.js), [Font Awesome](https://fontawesome.com/)

**Planned** *(open to change as I learn – see the roadmap)*

- Server: Node.js with Express
- Database: PostgreSQL (relational design, normalised schema, SQL queries)
- Auth: sessions or JWT with hashed passwords (bcrypt)
- Testing: Jest and Supertest
- Tooling: Git/GitHub Flow, GitHub Actions (CI), environment variables
- Deployment: cloud hosting (to be decided)

---

## 📂 Project Structure

```
coffee-roastery-ecommerce-store/
├── index.html            # Home page
├── pages/
│   ├── selection.html    # Coffee catalogue
│   ├── brew-gear.html    # Brewing equipment
│   ├── cart.html         # Shopping basket
│   ├── offers.html       # Subscription plans
│   ├── events.html       # Events & workshops
│   └── signup.html       # Registration
├── css/                  # style.css + third‑party styles (AOS, Font Awesome)
├── scripts/
│   ├── script.js         # Nav, slider, filters, add‑to‑cart, modal
│   ├── cart.js           # Basket rendering and quantity logic
│   └── …                 # jQuery, Isotope, Typed.js, AOS
├── images/               # Product, hero and branding images
├── webfonts/             # Font Awesome fonts
├── validation/           # W3C HTML & CSS validation reports
├── README.md
└── ROADMAP.md
```

---

## 🚀 Getting Started

### Just want to look around?

The site is hosted on GitHub Pages – no installation needed:

👉 **https://arnold-dsa.github.io/coffee-roastery-ecommerce-store/**

### Want to run it on your own computer? (optional – for development)

You only need this if you want to edit the code and test changes locally.

```bash
# 1. Download the code
git clone https://github.com/arnold-dsa/coffee-roastery-ecommerce-store.git
cd coffee-roastery-ecommerce-store
```

Then start a small local web server from that folder. Either:

- **VS Code:** install the *Live Server* extension, right‑click `index.html` and choose **Open with Live Server**, or
- **Python:** run `python -m http.server 8000` in the folder and open http://localhost:8000

No build step is needed for the current front‑end version. Back‑end setup instructions will be added here once the server is introduced.

## ⚠️ Known Limitations

These are tracked and scheduled in the [roadmap](./ROADMAP.md):

- Product data is hard‑coded in HTML; cart items are identified by product name and prices are read from page text
- Cart is stored only in the browser, so it is not shared across devices and can be edited by the user
- Login, register, contact, newsletter, subscription and checkout buttons are not connected to anything yet
- Header/footer markup is duplicated on every page
- Some scripts assume elements or libraries exist on every page (for example, jQuery is not loaded on `signup.html`, `events.html` or `offers.html`, and the slider code runs on every page)
- Forms have no handler or `method`, so submitting them reloads the page (a security issue for the login/register forms)
- Page meta descriptions are placeholders; a few images are very large and need optimising
- Event dates are static text and some have already passed

---

## 🗺️ Roadmap at a Glance

- [x] Static front‑end with responsive design and validation
- [ ] Refactor and clean up the front end
- [ ] Requirements, UML diagrams, ER diagram and API design
- [ ] Back‑end server and relational database
- [ ] Dynamic product catalogue served from an API
- [ ] User registration, login and sessions
- [ ] Server‑side cart, checkout and order history
- [ ] Subscriptions, event bookings, contact and newsletter handling
- [ ] Admin dashboard for products, orders and events
- [ ] Security hardening, automated testing and CI
- [ ] Deployment and final documentation

Full breakdown with tasks and the modules each phase draws on: **[ROADMAP.md](./ROADMAP.md)**.

---

## 🤝 Feedback & Contributions

This is primarily a personal learning project, but feedback is very welcome. If you spot a bug, a security concern or have a suggestion, please [open an issue](https://github.com/arnold-dsa/coffee-roastery-ecommerce-store/issues). Pull requests are welcome too – please open an issue first so we can discuss the change.

---

## 📄 Licence

A licence has not been chosen yet. Until one is added, all rights are reserved. Images and third‑party libraries remain the property of their respective owners.

---

## 👤 Author

**Arnold Tapiwa Munikwa**
Level 4 Diploma in Computing student (NCC) · Harare, Zimbabwe
GitHub: [@arnold-dsa](https://github.com/arnold-dsa)

*Star ⭐ the repo to follow the journey from static site to full‑stack application.*
