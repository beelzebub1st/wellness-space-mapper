ALTER TABLE public.investor_accounts
  ADD COLUMN company text NOT NULL DEFAULT '',
  ADD COLUMN phone text NOT NULL DEFAULT '',
  ADD COLUMN job_title text NOT NULL DEFAULT '',
  ADD COLUMN investor_type text NOT NULL DEFAULT '',
  ADD COLUMN preferred_contact text NOT NULL DEFAULT 'email';

ALTER TABLE public.investor_messages
  ADD COLUMN direction text NOT NULL DEFAULT 'to_admin',
  ADD COLUMN read_at timestamptz;

CREATE TABLE public.investor_uploads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES public.investor_accounts(id) ON DELETE CASCADE,
  title text NOT NULL,
  note text NOT NULL DEFAULT '',
  path text NOT NULL,
  file_name text NOT NULL,
  size_bytes bigint NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.investor_uploads TO service_role;
ALTER TABLE public.investor_uploads ENABLE ROW LEVEL SECURITY;
CREATE INDEX investor_uploads_account_idx ON public.investor_uploads(account_id);

CREATE TABLE public.investor_meetings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES public.investor_accounts(id) ON DELETE CASCADE,
  preferred_at timestamptz NOT NULL,
  alternate_at timestamptz,
  format text NOT NULL DEFAULT 'video',
  topic text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  admin_note text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.investor_meetings TO service_role;
ALTER TABLE public.investor_meetings ENABLE ROW LEVEL SECURITY;
CREATE INDEX investor_meetings_account_idx ON public.investor_meetings(account_id);