CREATE TABLE public.investor_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_sign_in_at timestamptz
);
GRANT ALL ON public.investor_accounts TO service_role;
ALTER TABLE public.investor_accounts ENABLE ROW LEVEL SECURITY;