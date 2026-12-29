# Cakes by Mayra

A full-stack client web application for **Cakes by Mayra**, a home bakery in Arlington, TX specializing in custom cakes and cookies. Built end-to-end with **Next.js (App Router)** and **TypeScript**, featuring a showcase homepage, cake and cookie galleries, custom order forms where customers can upload inspiration photos, an integrated order messaging/notification system, a protected client dashboard secured with **`jose`** JWT authentication, and automated builds/deployments via a **GitHub Actions CI/CD pipeline**.

**[Live Website](https://www.cakesbymayraa.com)** • **[GitHub Repository](https://github.com/oscarrios26/Cakes-by-Mayra.git)**


---

## Screenshots

| Home Page | Cake & Cookie Galleries | Order Form & Client Dashboard |
| :---: | :---: | :---: |
| <img width="250" alt="Cakes by Mayra Home" src="<img width="1284" height="2670" alt="IMG_3116" src="https://github.com/user-attachments/assets/fca581ee-b14c-4542-94a8-7e28e6c1365c" />
" /> | <img width="250" alt="Cake & Cookie Galleries" src="<img width="1284" height="2674" alt="IMG_3122" src="https://github.com/user-attachments/assets/4799d406-6e5a-445a-953d-8075168c41a6" />
" /> | <img width="250" alt="Order Form & Dashboard" src="<img width="1284" height="2637" alt="IMG_3119" src="https://github.com/user-attachments/assets/535efc32-6572-453c-869b-52f90b95a4d3" />
" /> |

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
├── .github/workflows/             # GitHub Actions CI/CD pipelines
└── cakes-by-mayra/
    ├── app/
    │   ├── api/                   # Next.js API routes (cake-clients, cookie-clients, login, log-out)
    │   ├── cake-gallery/          # Dynamic S3 cake portfolio page
    │   ├── cookie-gallery/        # Dynamic S3 cookie portfolio page
    │   ├── cake-inquiry/          # Custom cake order form with photo upload
    │   ├── cookie-inquiry/        # Custom cookie order form with photo upload
    │   ├── dashboard/             # Protected client dashboard (orders & S3 gallery manager)
    │   ├── log-in/                # Admin login page
    │   ├── components/            # Nav, Footer & GalleryUploader components
    │   ├── actions.ts             # Next.js Server Actions
    │   └── page.tsx               # Showcase homepage
    ├── lib/
    │   ├── config/db.ts           # MongoDB connection setup
    │   ├── models/                # Mongoose schemas (admin.ts, cake.ts, cookie.ts)
    │   ├── auth.ts                # jose JWT signing & verification helpers
    │   ├── s3.ts                  # AWS S3 client & upload/delete utilities
    │   └── sendAdminSms.ts        # SMS order notification helper
    ├── netlify.toml               # Netlify build & Next.js plugin config
    ├── next.config.ts
    ├── package.json
    ├── proxy.ts                   # Route protection & request proxy
    └── tsconfig.json
```

---

