#!/bin/sh
# Deploy produksi ke Vercel: tautkan project, set env dari .env.local, lalu deploy.
# Kunci anon Supabase memang publik (dilindungi RLS); service role disimpan sebagai secret.
set -e
cd "$(dirname "$0")/.."

vercel whoami >/dev/null
vercel link --yes --project poskobencana

for n in NEXT_PUBLIC_SUPABASE_URL NEXT_PUBLIC_SUPABASE_ANON_KEY SUPABASE_SERVICE_ROLE_KEY; do
  v=$(grep "^$n=" .env.local | cut -d= -f2-)
  tipe=config
  [ "$n" = "SUPABASE_SERVICE_ROLE_KEY" ] && tipe=secret
  vercel env add "$n" --environment production --type "$tipe" --value "$v" --yes --force
done

vercel deploy --prod --yes
