-- How the person reached the site (google, chatgpt, instagram…). Old rows stay empty.
ALTER TABLE "contact_leads" ADD COLUMN IF NOT EXISTS "foundVia" TEXT;
ALTER TABLE "portal_leads"  ADD COLUMN IF NOT EXISTS "foundVia" TEXT;
ALTER TABLE "funnel_leads"  ADD COLUMN IF NOT EXISTS "foundVia" TEXT;
