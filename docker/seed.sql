-- Local demo investor (password: InvestorLocal1!)
INSERT INTO public.investor_accounts (name, email, password_hash, active)
VALUES (
  'Local Investor',
  'investor@local.test',
  'a6eda9e7145728703959295a2cbeba31:8b80a986f23fbad16a48f54ff1f0f0024045105968d7ade327733f76ffcce208',
  true
)
ON CONFLICT (email) DO NOTHING;

-- Funding seed already inserted by migration 0003; ensure row exists for local.
INSERT INTO public.investor_funding (id, goal, raised, investor_count)
VALUES (1, 3000000, 1250000, 8)
ON CONFLICT (id) DO NOTHING;
