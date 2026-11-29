CREATE TABLE public.investor_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES public.investor_accounts(id) ON DELETE CASCADE,
  question text NOT NULL,
  answer text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX investor_questions_account_idx ON public.investor_questions(account_id, created_at);
GRANT ALL ON public.investor_questions TO service_role;
ALTER TABLE public.investor_questions ENABLE ROW LEVEL SECURITY;