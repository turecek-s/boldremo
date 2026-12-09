#!/usr/bin/env bash
# Checks the daily spam cleanup against a draft's own database (never the live one):
# only rows sorted as spam and older than 30 days may be deleted.
# Needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for the draft backend.
set -euo pipefail
case "$SUPABASE_URL" in
  http://127.0.0.1:*|http://localhost:*) ;;
  *) echo "Refusing to run: SUPABASE_URL is not a local draft backend"; exit 2 ;;
esac
API="$SUPABASE_URL/rest/v1"
MARK="cleanup-test-$$@example.com"
H=(-H "apikey: $SUPABASE_SERVICE_ROLE_KEY" -H "Authorization: Bearer $SUPABASE_SERVICE_ROLE_KEY" -H "Content-Type: application/json")
cleanup() { curl -s -o /dev/null -X DELETE "${H[@]}" "$API/contact_submissions?email=eq.$MARK"; }
trap cleanup EXIT

old=$(date -u -d '40 days ago' +%FT%TZ); edge=$(date -u -d '29 days ago' +%FT%TZ)
row() { printf '{"first_name":"%s","last_name":"Test","email":"%s","phone":"","message":"cleanup test row","category":%s,"created_at":"%s"}' "$1" "$MARK" "$2" "$3"; }
curl -sf -o /dev/null -X POST "${H[@]}" "$API/contact_submissions" -d "[
  $(row spam-old '"spam"' "$old"), $(row spam-recent '"spam"' "$edge"),
  $(row lead-old '"lead"' "$old"), $(row vendor-old '"vendor"' "$old"), $(row none-old null "$old")]"

deleted=$(curl -sf -X POST "${H[@]}" "$API/rpc/delete_old_spam_contact_submissions" -d '{}')
left=$(curl -sf "${H[@]}" "$API/contact_submissions?email=eq.$MARK&select=first_name&order=first_name" | tr -d ' \n')
want='[{"first_name":"lead-old"},{"first_name":"none-old"},{"first_name":"spam-recent"},{"first_name":"vendor-old"}]'
echo "deleted: $deleted"; echo "left: $left"
[ "$deleted" = "1" ] && [ "$left" = "$want" ] && echo "PASS: only old spam was deleted" || { echo "FAIL"; exit 1; }
