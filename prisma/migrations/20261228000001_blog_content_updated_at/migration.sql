-- The day a post's words last changed (title, excerpt or text). Filled from
-- updatedAt (checked against the 18-23 Dec change notes), except one post
-- whose rewrite date the owner set as 18 December 2026 (task 6c).
ALTER TABLE "blog_posts" ADD COLUMN IF NOT EXISTS "contentUpdatedAt" TIMESTAMP(3);
UPDATE "blog_posts" SET "contentUpdatedAt" = "updatedAt" WHERE "contentUpdatedAt" IS NULL;
UPDATE "blog_posts" SET "contentUpdatedAt" = '2026-12-18 06:30:00' WHERE "slug" = 'shopify-traffic-but-no-sales';
ALTER TABLE "blog_posts" ALTER COLUMN "contentUpdatedAt" SET DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "blog_posts" ALTER COLUMN "contentUpdatedAt" SET NOT NULL;
