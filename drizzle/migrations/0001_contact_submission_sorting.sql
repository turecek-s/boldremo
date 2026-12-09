ALTER TABLE public.contact_submissions
  ADD COLUMN IF NOT EXISTS category text,
  ADD COLUMN IF NOT EXISTS category_reason text,
  ADD COLUMN IF NOT EXISTS category_method text;

ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_category_check
  CHECK (category IS NULL OR category IN ('lead', 'vendor', 'spam'));

CREATE INDEX IF NOT EXISTS contact_submissions_spam_created_at_idx
  ON public.contact_submissions (created_at)
  WHERE category = 'spam';

-- Removes only rows sorted as spam that are older than 30 days.
-- Rows with any other category, or with no category, are never touched.
CREATE OR REPLACE FUNCTION public.delete_old_spam_contact_submissions()
RETURNS integer
LANGUAGE sql
SET search_path = public
AS $$
  WITH deleted AS (
    DELETE FROM public.contact_submissions
    WHERE category = 'spam'
      AND created_at < now() - interval '30 days'
    RETURNING 1
  )
  SELECT count(*)::integer FROM deleted;
$$;

REVOKE ALL ON FUNCTION public.delete_old_spam_contact_submissions() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.delete_old_spam_contact_submissions() TO service_role;

CREATE EXTENSION IF NOT EXISTS pg_cron;

SELECT cron.schedule(
  'delete-old-spam-contact-submissions',
  '14 9 * * *',
  $$SELECT public.delete_old_spam_contact_submissions();$$
);