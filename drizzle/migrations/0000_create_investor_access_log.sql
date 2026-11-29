CREATE TABLE public.investor_access_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  signed_in_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.investor_access_log TO service_role;
ALTER TABLE public.investor_access_log ENABLE ROW LEVEL SECURITY;
CREATE INDEX investor_access_log_time_idx ON public.investor_access_log (signed_in_at DESC);