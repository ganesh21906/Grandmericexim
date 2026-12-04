# Production Deployment Guide — GRANDMERIC EXIM

## 1. Switching to Production PostgreSQL

1. Provision a managed PostgreSQL database (e.g., Neon, Supabase, Railway, or AWS RDS).
2. In `prisma/schema.prisma`, update the datasource provider:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Set `DATABASE_URL` in your production environment:
   ```
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/grandmeric_exim?schema=public"
   ```
4. Run schema migration and seed:
   ```bash
   npx prisma generate
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

## 2. Required Production Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `AUTH_SECRET`: 32+ character cryptographically random string (`openssl rand -hex 32`)
- `NEXT_PUBLIC_SITE_URL`: Your production domain (e.g., `https://www.grandmericexim.com`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`: Official corporate email SMTP credentials
- `ADMIN_NOTIFICATION_EMAIL`: Email address where new buyer RFQs and supplier applications are sent

## 3. Hosting & Domain Configuration

- **Recommended Platforms:** Vercel, Railway, Render, or a hardened Ubuntu VPS with Nginx + PM2 + Let's Encrypt HTTPS.
- **File Uploads:** Uploaded documents and product images are stored under `public/uploads/`. On ephemeral serverless platforms (like Vercel), mount persistent storage or swap `src/lib/upload.ts` to an S3/R2 bucket. On a VPS or persistent-disk host (Railway/Render/Docker volume), `public/uploads/` persists directly.
- **HTTPS:** Enforce HTTPS at the reverse proxy / CDN layer so `secure: true` session cookies function properly.
- **Google Search Console:** Submit `https://www.grandmericexim.com/sitemap.xml` once live.
