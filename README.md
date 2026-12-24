# Cakes by Mayra

A full-stack client web application for **Cakes by Mayra**, a home bakery in Arlington, TX specializing in custom cakes and cookies. Built end-to-end with **Next.js (App Router)** and **TypeScript**, featuring a showcase homepage, cake and cookie galleries, custom order forms where customers can upload inspiration photos, an integrated order messaging/notification system, a protected client dashboard secured with **`jose`** JWT authentication, and automated builds/deployments via a **GitHub Actions CI/CD pipeline**.

**[Live Website](https://www.cakesbymayraa.com)** • **[GitHub Repository](https://github.com/oscarrios26/Cakes-by-Mayra.git)**


---

## Screenshots

| Home Page | Cake & Cookie Galleries | Order Form & Client Dashboard |
| :---: | :---: | :---: |
| <img width="250" alt="Cakes by Mayra Home" src="PASTE_HOME_IMAGE_URL_HERE" /> | <img width="250" alt="Cake & Cookie Galleries" src="PASTE_GALLERY_IMAGE_URL_HERE" /> | <img width="250" alt="Order Form & Dashboard" src="PASTE_DASHBOARD_IMAGE_URL_HERE" /> |

---

## Key Features

* **Showcase Homepage & Cloud Galleries (`@aws-sdk/client-s3`):** Features a welcoming landing page alongside dedicated **Cake Gallery** and **Cookie Gallery** routes dynamically fetched from **Amazon S3**.
* **Custom Order Forms with Photo Uploads:** Dedicated **Cake Inquiry** and **Cookie Inquiry** forms that allow customers to submit order details, event dates, and upload reference photos of the cakes or cookies they want directly to **Amazon S3**.
* **Order Notifications & Messaging System:** Integrated messaging workflow that alerts the bakery owner whenever a new order inquiry is submitted and displays full customer order details and attached inspiration photos.
* **Protected Client Admin Dashboard (`jose` JWT):** Secured with **`jose`** (`SignJWT` & `jwtVerify`) and HTTP-only cookies, enabling the client to view incoming cake/cookie orders and add or delete gallery photos on the live site.
* **Full-Stack Next.js & MongoDB Architecture:** Combines **Next.js App Router** pages and **API Route Handlers** with **MongoDB** and **Mongoose** persistence in a single TypeScript codebase.
* **Automated CI/CD Pipeline:** Continuous integration and deployment via **GitHub Actions** automatically runs TypeScript checks and Next.js production builds on push/pull requests before deploying updates to **Netlify**.

---

## Tech Stack

* **Framework & Language:** Next.js (App Router & API Routes), React, TypeScript
* **Authentication & Security:** `jose` (JWT signing & verification), HTTP-only cookies, `bcrypt`
* **Database & Cloud Storage:** MongoDB, Mongoose, AWS SDK v3 (`@aws-sdk/client-s3`)
* **Styling & Deployment:** CSS Modules, Netlify
* **DevOps & CI/CD:** GitHub Actions

---

## Project Structure

```text
├── .github/workflows/         # GitHub Actions CI/CD workflow definitions
├── src/ (or app/)
│   ├── app/
│   │   ├── api/               # Next.js backend API routes (auth, inquiries, gallery S3, notifications)
│   │   ├── cake-gallery/      # Dynamic S3 cake portfolio page
│   │   ├── cookie-gallery/    # Dynamic S3 cookie portfolio page
│   │   ├── cake-inquiry/      # Custom cake order form with photo upload
│   │   ├── cookie-inquiry/    # Custom cookie order form with photo upload
│   │   ├── dashboard/         # Protected client dashboard (orders, messages & S3 photo manager)
│   │   └── page.tsx           # Showcase homepage
│   ├── components/            # Responsive Nav, Footer & UI components
│   ├── lib/                   # MongoDB connection, S3 client, messaging & jose JWT helpers
│   └── models/                # Mongoose schemas (CakeClient, CookieClient, Admin)
├── netlify.toml
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

