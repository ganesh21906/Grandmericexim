# Backup & Maintenance Guide — GRANDMERIC EXIM

## 1. Database Backups

- **SQLite (Single-server):** Back up `prisma/dev.db` daily using a scheduled copy to off-server storage.
- **PostgreSQL (Production):** Schedule automated daily `pg_dump` backups or enable point-in-time recovery (PITR) on your managed PostgreSQL provider:
  ```bash
  pg_dump "$DATABASE_URL" -Fc -f "backup-$(date +%F).dump"
  ```

## 2. Uploaded Files Backup

- Periodically archive `public/uploads/` (supplier catalogues, buyer RFQ attachments, admin-uploaded product images).

## 3. Security & Routine Maintenance

- Rotate `AUTH_SECRET` and the admin password periodically.
- Review `EmailLog` in `/admin` (Overview tab) to verify SMTP delivery health.
- Review pending supplier applications and new buyer RFQs in `/admin`.
- Once LLP incorporation, IEC, and GSTIN are officially issued, enter them in `/admin` -> **Website & Contact** so they appear in the site footer.
