# Kindred — Find your people

A warm, responsive, installable front-end prototype for an 18+ dating and social-discovery community.

## Run
Open `index.html` or serve this folder with a static web server.

## Prototype features
- Responsive Kindred landing page and discovery cards
- Likes and signup dialog with a basic date-of-birth age check
- PWA manifest and service worker foundation
- No subscriptions or premium-tier UI

## Production status and safety
This repository is a front-end prototype, not a live dating service. Demo profiles are fictional. Signup does not create an account and messaging is not connected. Before accepting real members, implement secure authentication, robust age assurance, backend/database, profile and image storage, real-time messaging, blocking/reporting, moderation and abuse response, privacy controls, account deletion, rate limits, and legal/community policies. Do not collect real user data until these systems are implemented and reviewed.

The front end may be hosted on a free static tier. A fully operational service (database, storage, messaging, verification and moderation) may incur costs; zero-cost operation cannot be guaranteed.


## Supabase connection test
The front end reads the public Supabase project URL and publishable key from `supabase-config.js` and performs a read-only request to the temporary `todos` test table. The publishable key is intended for browser use; never place a Supabase secret/service-role key in this file. The test table is public-read and contains only a dummy connection-test row. Remove it after the integration smoke test.
