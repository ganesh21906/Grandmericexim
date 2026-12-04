# GRANDMERIC EXIM — Corporate Website & B2B Discovery Platform

An international corporate website, product catalogue, Global Business Directory, buyer/supplier enquiry platform, and full Administrator CMS for **GRANDMERIC EXIM** (Tamil Nadu, India).

## Technology Stack

- **Frontend & Backend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Database & ORM:** Prisma ORM v6 (SQLite for local zero-config development; PostgreSQL-ready for production)
- **Authentication & Security:** HTTP-only signed JWT cookies (`jose`), `bcryptjs` password hashing, Zod input validation, sliding-window rate limiting, honeypot spam traps, secure file upload validation
- **Email Notifications:** Nodemailer SMTP with automatic `EmailLog` database fallback when SMTP is not configured

## Quick Start (Local Development)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   Copy `.env.example` to `.env` and update `AUTH_SECRET` and optional SMTP settings.
3. Initialize database and seed initial data:
   ```bash
   npx prisma generate
   npx prisma db push
   npx tsx prisma/seed.ts
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000`.

## Default Seeded Credentials

- **Administrator Console (`/admin`):**
  - **Email:** `admin@grandmericexim.com`
  - **Password:** `Grandmeric@2026`
  - *Change this password immediately in production.*
- **Demo Free Trade Member (`/account`):**
  - **Email:** `importer.demo@example.com`
  - **Password:** `Buyer@2026`

## Key Modules

- **Public Corporate Pages:** Homepage (`/`), About Us (`/about`), Products Catalogue (`/products` & `/products/[slug]`), Global Sourcing (`/sourcing`), Global Business Directory (`/directory` & `/directory/[slug]`), Become a Supplier (`/become-supplier`), Request a Quotation (`/request-quote`), Contact Us (`/contact`), and Legal pages (`/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`, `/disclaimer`).
- **Free Trade Account (`/account`):** Saved products, saved directory profiles, buyer enquiry history, profile & contact preferences.
- **Admin Console (`/admin`):** Overview KPIs, Product & Category Management, Supplier Application Review (with one-click publish to Directory), Buyer RFQ Management + CSV Export, Directory Management, User Management, Website & SEO Settings (including LLP/IEC/GSTIN fields that remain hidden until populated), and Modular Subscription Plan Management.



BY GK on 4/12/2026
The website codebase, database schema, responsive UI, and admin console are complete and verified locally. Here are the remaining **deployment, configuration, and business-readiness** steps before going live:

### 1. Security & Pre-Launch Cleanup
- **Change Admin Password:** Sign in at `/admin` (`admin@grandmericexim.com` / `Grandmeric@2026`) and update the password before deploying.
- **Clear Test Data:** Remove the two automated test RFQs (`RFQ-2026-725379` and `RFQ-2026-A28560`) and the demo buyer account (`importer.demo@example.com`) if you do not want sample data in production.

### 2. Production Database & Hosting Setup
- **Switch to PostgreSQL:** The local setup uses SQLite (`prisma/dev.db`). For production, provision a PostgreSQL database (e.g., Neon, Supabase, Railway, or VPS), change `provider = "postgresql"` in [schema.prisma](file:///c:/Users/MR_GK/Desktop/GRANDMERIC%20EXIM%20LLP/Website/prisma/schema.prisma), set `DATABASE_URL` and a 32+ character `AUTH_SECRET`, and run `npx prisma db push` + `npx tsx prisma/seed.ts` (see [DEPLOYMENT.md](file:///c:/Users/MR_GK/Desktop/GRANDMERIC%20EXIM%20LLP/Website/DEPLOYMENT.md)).
- **Domain, HTTPS & File Storage:** Point your domain, set `NEXT_PUBLIC_SITE_URL` to your `https://` URL, and ensure persistent storage for `public/uploads/` (if hosting on serverless platforms like Vercel, switch [upload.ts](file:///c:/Users/MR_GK/Desktop/GRANDMERIC%20EXIM%20LLP/Website/src/lib/upload.ts) to S3/Cloudflare R2).

### 3. Live Email Delivery (SMTP)
- Currently, enquiry and registration emails are recorded in the Admin `EmailLog` (`LOGGED_NO_SMTP`) because SMTP is not configured in `.env`.
- Add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `ADMIN_NOTIFICATION_EMAIL` (using `grandmericexim@gmail.com` or your custom domain email) so RFQ acknowledgements, supplier alerts, and password-reset links send automatically.

### 4. Business Content Updates (As Issued / Available)
- **Registrations (`/admin` -> Website & Contact):** Enter your **LLP Number**, **IEC**, and **GSTIN** once officially issued (they stay hidden until populated).
- **Product Specs (`/admin` -> Products):** Enter confirmed HSN codes, MOQs, or real product photos when ready (currently unconfirmed specs display `Available on request`).
- **Team Photos (`/admin` -> Our Team):** Upload real photographs for **Ganeshkumar P**, **Mohan K**, **Barathselvam M**, and **Avinash R** when available.
- **SEO & Analytics:** Add your Google Analytics ID and social media links in `/admin` -> **Website & Contact**, and submit `https://<your-domain>/sitemap.xml` to Google Search Console after launch.