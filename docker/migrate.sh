#!/bin/sh
set -eu

echo "Waiting for Postgres..."
until pg_isready -h "$PGHOST" -U "$PGUSER" -d "$PGDATABASE" >/dev/null 2>&1; do
  sleep 1
done

psql -v ON_ERROR_STOP=1 -h "$PGHOST" -U "$PGUSER" -d "$PGDATABASE" <<'SQL'
CREATE TABLE IF NOT EXISTS public._wt_schema_migrations (
  filename text PRIMARY KEY,
  applied_at timestamptz NOT NULL DEFAULT now()
);
SQL

echo "Applying migrations..."
for f in /migrations/*.sql; do
  name=$(basename "$f")
  applied=$(psql -tAc "SELECT 1 FROM public._wt_schema_migrations WHERE filename = '$name'" -h "$PGHOST" -U "$PGUSER" -d "$PGDATABASE" || true)
  if [ "$applied" = "1" ]; then
    echo " skip $name"
    continue
  fi
  echo " -> $name"
  psql -v ON_ERROR_STOP=1 -h "$PGHOST" -U "$PGUSER" -d "$PGDATABASE" -f "$f"
  psql -v ON_ERROR_STOP=1 -h "$PGHOST" -U "$PGUSER" -d "$PGDATABASE" -c "INSERT INTO public._wt_schema_migrations (filename) VALUES ('$name')"
done

echo "Seeding local demo data..."
psql -v ON_ERROR_STOP=1 -h "$PGHOST" -U "$PGUSER" -d "$PGDATABASE" -f /seed/seed.sql

echo "Migrations complete."
