-- What the person chose in "How did you hear about us?" on the website forms. Old rows stay empty.
ALTER TABLE "contact_leads" ADD COLUMN IF NOT EXISTS "heardFrom" TEXT;
ALTER TABLE "portal_leads"  ADD COLUMN IF NOT EXISTS "heardFrom" TEXT;
ALTER TABLE "funnel_leads"  ADD COLUMN IF NOT EXISTS "heardFrom" TEXT;
