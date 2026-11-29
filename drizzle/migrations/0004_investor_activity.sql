CREATE TABLE public.investor_activity (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), account_id uuid NOT NULL REFERENCES public.investor_accounts(id) ON DELETE CASCADE, action text NOT NULL CHECK (action IN ('portal_opened','data_bank_viewed','question_asked','document_downloaded')), detail text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX investor_activity_account_idx ON public.investor_activity (account_id, created_at DESC);
GRANT ALL ON public.investor_activity TO service_role;
ALTER TABLE public.investor_activity ENABLE ROW LEVEL SECURITY;