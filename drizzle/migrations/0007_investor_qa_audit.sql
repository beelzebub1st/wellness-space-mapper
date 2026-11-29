-- Pending Q&A: empty answer means awaiting admin reply
ALTER TABLE public.investor_questions
  ALTER COLUMN answer SET DEFAULT '';

ALTER TABLE public.investor_questions
  ALTER COLUMN answer DROP NOT NULL;

ALTER TABLE public.investor_questions
  ADD COLUMN IF NOT EXISTS answered_at timestamptz,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending';

UPDATE public.investor_questions
  SET status = CASE WHEN COALESCE(trim(answer), '') = '' THEN 'pending' ELSE 'answered' END
  WHERE status IS NULL OR status = 'pending';

ALTER TABLE public.investor_questions
  DROP CONSTRAINT IF EXISTS investor_questions_status_check;

ALTER TABLE public.investor_questions
  ADD CONSTRAINT investor_questions_status_check
  CHECK (status IN ('pending', 'answered'));

-- Expand activity actions for PDF downloads + explicit logins
ALTER TABLE public.investor_activity DROP CONSTRAINT IF EXISTS investor_activity_action_check;
ALTER TABLE public.investor_activity
  ADD CONSTRAINT investor_activity_action_check
  CHECK (action IN (
    'portal_opened',
    'data_bank_viewed',
    'question_asked',
    'question_answered',
    'document_downloaded',
    'pdf_downloaded',
    'login',
    'logout'
  ));

CREATE INDEX IF NOT EXISTS investor_questions_status_idx
  ON public.investor_questions (status, created_at DESC);
