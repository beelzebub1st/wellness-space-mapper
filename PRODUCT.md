# Wellness Tech Space Mapper

## Purpose

Patients and investors choose Wellness Tech after seeing what its facilities offer. Interactive facility floor plans make Flagship, JOA, and KIAN tangible; a gated Investor Data Room supports diligence for the raise.

## Audiences

- Prospective patients exploring spaces, devices, and services
- Investors and advisors reviewing the confidential Data Bank and portal tools
- Admins managing accounts, documents, funding, meetings, and visitor logs

## Surfaces

| Route | Role |
| --- | --- |
| `/` | Flagship 2-floor facility floor plan |
| `/joa` | JOA by Wellness Tech (~2,600 sq ft satellite) |
| `/kian` | KIAN Privé two-room suite + services |
| `/investors` | Authenticated investor Data Room + dashboard |
| `/investors/log` | Admin accounts, logs, docs, funding, meetings |

## Non-negotiable content

- All room names, devices, sqft, access tags, and photography
- Brand pillars, tagline (“Intelligent Health. Limitless You.”), palette meanings
- Investor databank (`src/server/databank.md`) verbatim behind auth
- Investor/admin features: AI Q&A history, funding, docs, contact, profile, uploads, inbox, meetings

## Constraints

- Custom investor/admin sessions (not Supabase Auth for portal)
- Data via Supabase/PostgREST service role
- Confidential investor surfaces: `noindex`
- Lovable-connected repo: no force-push / history rewrite
