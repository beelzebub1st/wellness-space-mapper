CREATE TABLE public.site_visitor_log (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), visitor_id text NOT NULL, event text NOT NULL CHECK (event IN ('signed_in','signed_out','page_view')), path text NOT NULL DEFAULT '', device text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX site_visitor_log_created_idx ON public.site_visitor_log (created_at DESC);
GRANT ALL ON public.site_visitor_log TO service_role;
ALTER TABLE public.site_visitor_log ENABLE ROW LEVEL SECURITY;