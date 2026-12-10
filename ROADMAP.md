# 🗺️ Roadmap – Bean Boutique

This document explains where the project is, where it is going, and how each step connects to what I'm learning in the NCC Level 4 Diploma in Computing (L4DC).

**How to read this file**

- `[x]` done · `[ ]` to do
- Phases are roughly in order, but some tasks will overlap.
- Technology choices marked *(proposed)* may change as I learn and test what works best.
- Progress is tracked with GitHub Issues, Milestones and a Project board (see [How progress is tracked](#-how-progress-is-tracked)).

---

## Overview

```
Phase 1  Front end ............ ✅ Done
Phase 2  Clean-up & design .... 🔜 Next
Phase 3  Back end & database .. ⏳
Phase 4  Accounts & orders .... ⏳
Phase 5  Features & admin ..... ⏳
Phase 6  Security & testing ... ⏳
Phase 7  Deployment & docs .... ⏳
Phase 8  Stretch goals ........ 💡
```

---

## ✅ Phase 1 – Front‑End Foundation (Complete)

- [x] Multi‑page site: Home, Our Coffee, Brew Gear, Cart, Special Offers, Events, Register
- [x] Responsive layout with mobile sidebar navigation
- [x] Product filtering (Isotope) and animated search placeholder (Typed.js)
- [x] Home page slider, scroll animations (AOS) and newsletter modal
- [x] Client‑side cart using `localStorage` (add, change quantity, remove, totals)
- [x] HTML5 form validation on login, register and contact forms
- [x] Accessibility basics (ARIA, `inert`, alt text, labelled inputs)
- [x] W3C HTML and CSS validation
- [x] Project pushed to GitHub

---

## 🔜 Phase 2 – Clean‑Up, Planning & Design

**Goal:** fix the foundations and design the system properly *before* writing back‑end code.

### 2.1 Front‑end clean‑up
- [ ] Fix the absolute script path on `index.html` (`/scripts/jquery.min.js` → relative) so the site works on GitHub Pages
- [ ] Load jQuery on every page that needs it and guard scripts so they only run where their elements exist (e.g. slider code on pages without a slider) – see the [issue list](./ISSUES.md)
- [ ] Split `script.js` into smaller, page‑specific modules (nav, slider, catalogue, cart, modal)
- [ ] Remove duplicated header/footer markup (shared partials or server‑side templates in Phase 3)
- [ ] Give each product a stable `id` instead of using its name
- [ ] Write real meta descriptions and Open Graph tags
- [ ] Compress oversized images and convert to WebP where possible
- [ ] Replace the demo "show modal on every reload" behaviour with once‑per‑session logic
- [ ] Add a `.gitignore`, licence and `CONTRIBUTING` notes

### 2.2 Systems analysis & design
- [ ] Write the problem statement, scope and user personas (customer, admin)
- [ ] Gather functional and non‑functional requirements
- [ ] Draw use‑case diagrams and write key user stories
- [ ] Draw an Entity‑Relationship Diagram (users, products, categories, carts, orders, order items, subscriptions, events, bookings, messages)
- [ ] Normalise the schema (to 3NF) and document the data dictionary
- [ ] Draw activity/sequence diagrams for checkout and login
- [ ] Design the REST API (endpoints, request/response formats, status codes)
- [ ] Create wireframes for new pages (login, account, checkout, order history, admin)
- [ ] Store all diagrams in a `/docs` folder

**Module links:** Systems Analysis & Design, Database Design, Website Design & Development, Professional Practice

---

## ⏳ Phase 3 – Back End & Database

**Goal:** a running server connected to a database, serving real data.

- [ ] Initialise the server project (Node.js + Express *(proposed)*)
- [ ] Organise code with a clear structure (routes → controllers → services → data access)
- [ ] Use environment variables for configuration (never commit secrets)
- [ ] Create the database and write migration/seed scripts
- [ ] Seed the database with the existing six coffees and six gear items
- [ ] Build product endpoints: list, filter by category/roast/origin, search, get one
- [ ] Replace hard‑coded product HTML with data fetched from the API
- [ ] Add input validation, consistent error responses and request logging
- [ ] Serve the front end from the server and introduce shared templates for header/footer

**Module links:** Programming, Database Design & Development, Website Design & Development

---

## ⏳ Phase 4 – Accounts, Cart & Orders

**Goal:** customers can register, log in, shop and place orders.

### 4.1 Authentication
- [ ] Registration endpoint with validation (unique email, password rules)
- [ ] Password hashing (bcrypt) – never store plain‑text passwords
- [ ] Login and logout with sessions or JWT *(proposed: decide after comparing both)*
- [ ] Protected routes and role‑based access (customer vs admin)
- [ ] Connect the existing Register and Login forms to the API
- [ ] Account page: view and edit profile, change password
- [ ] Password reset flow *(later, needs email)*

### 4.2 Cart & checkout
- [ ] Server‑side cart linked to the user (and guest cart merged on login)
- [ ] Server calculates prices and totals – the browser is never trusted for prices
- [ ] Stock checking and quantity limits
- [ ] Checkout form: delivery address, contact details, order summary
- [ ] Create orders and order items inside a database **transaction**
- [ ] Order confirmation page and order history
- [ ] Order statuses (pending → paid → roasted → shipped → delivered)

**Module links:** Programming, Database Design & Development, Security

---

## ⏳ Phase 5 – Extra Features & Admin

- [ ] **Subscriptions:** connect the plan buttons on the Special Offers page to real subscription records
- [ ] **Events:** store events in the database, hide past events, booking with seat limits
- [ ] **Contact form:** save messages to the database (and notify the admin)
- [ ] **Newsletter:** save subscribers and generate/validate discount codes
- [ ] **Search:** real product search behind the Typed.js search box
- [ ] **Admin dashboard:** add/edit/delete products, manage stock, view and update orders, manage events, read messages
- [ ] Image upload and validation for product photos
- [ ] Pagination and sorting on product lists

**Module links:** Programming, Database Design & Development, Systems Analysis & Design

---

## ⏳ Phase 6 – Security, Quality & Testing

### Security
- [ ] Parameterised queries everywhere (prevent SQL injection)
- [ ] Output encoding and sanitisation (prevent XSS) – replace risky `innerHTML`‑style rendering
- [ ] CSRF protection and secure, HTTP‑only cookies
- [ ] HTTPS, security headers (e.g. Helmet) and CORS configuration
- [ ] Rate limiting on login and contact endpoints
- [ ] Review against the OWASP Top 10 and document findings
- [ ] Data protection: collect only what is needed, write a privacy note

### Testing & quality
- [ ] Unit tests for business logic (pricing, cart, validation)
- [ ] API tests for every endpoint
- [ ] Manual test plan and test log (test cases, expected vs actual results)
- [ ] Cross‑browser and mobile testing
- [ ] Accessibility audit (Lighthouse / axe)
- [ ] Linting and formatting (ESLint, Prettier)
- [ ] GitHub Actions workflow to run tests on every push

**Module links:** Security, Programming, Professional Practice

---

## ⏳ Phase 7 – Deployment & Documentation

- [ ] Choose hosting for the app and database
- [ ] Set up separate development and production configuration
- [ ] Deploy with HTTPS and a custom domain *(optional)*
- [ ] Automated deployment from the `main` branch
- [ ] Database backups and a basic monitoring/logging plan
- [ ] Document how the app is networked: client ↔ server ↔ database, ports, DNS, HTTP/HTTPS
- [ ] Complete API documentation (e.g. OpenAPI/Swagger or a Postman collection)
- [ ] Add screenshots and a live demo link to the README
- [ ] Write the final project report and reflection

**Module links:** Networking, Computer Systems, Professional Practice

---

## 💡 Phase 8 – Stretch Goals

- [ ] Online payments through a gateway that supports Zimbabwe (e.g. Paynow) – start in test mode
- [ ] Transactional emails (order confirmation, password reset)
- [ ] Product reviews and ratings
- [ ] Wishlist
- [ ] Multi‑currency pricing
- [ ] Progressive Web App (installable, offline basket)
- [ ] Order tracking page
- [ ] Analytics dashboard for the admin
- [ ] Containerise with Docker
- [ ] Dark mode

---

## 🎓 How the Modules Connect to the Project

A quick map of where each area of the diploma is applied. *(Adjust to match the exact module names on your course.)*

| Area of study | Where it shows up in this project |
|---------------|-----------------------------------|
| Programming | Server logic, cart and pricing rules, validation, modular code, unit tests |
| Database Design & Development | ER diagram, normalisation, SQL, transactions, seed data, backups |
| Website Design & Development | Responsive UI, accessibility, SEO, API‑driven pages |
| Systems Analysis & Design | Requirements, use cases, UML, wireframes, API design |
| Networking | Client–server model, HTTP/HTTPS, ports, DNS, deployment architecture |
| Security | Authentication, hashing, injection/XSS/CSRF protection, OWASP review |
| Computer Systems | Hosting environment, operating system and server configuration |
| Professional Practice | Git workflow, documentation, testing, ethics, data protection, project management |

---

## 📌 How Progress Is Tracked

- **Milestones** – one per phase above
- **Issues** – one per task, labelled by area (`frontend`, `backend`, `database`, `security`, `docs`)
- **Project board** – To Do → In Progress → Done
- **Branches** – `main` stays stable; features are built on `feature/<name>` branches and merged by pull request
- **Commits** – short, meaningful messages (e.g. `feat: add product API endpoint`)

---

## 🕒 Changelog

| Date | Update |
|------|--------|
| Dec 2026 | Front end complete and pushed to GitHub; README and roadmap added |

---

*This roadmap is a living document – it will be updated as each phase is completed.*
