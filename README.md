# Kindred — Find your people

A free, mobile-friendly 18+ dating and social-discovery web app.

## Current features
- Supabase email/password registration and sign-in
- Date-of-birth self-attestation: the database rejects registrations whose supplied date indicates under 18
- Member profiles, profile photos, interests and city
- Discovery and likes
- Mutual-match list
- Messaging between mutual matches
- Member blocking and reporting
- RLS policies on public tables and a private avatar bucket
- Installable PWA foundation for Android browsers

## Deploy on Render
This is a static site. Set the Render service to Static Site, publish directory `.`, and deploy from the main branch. If the existing Render service already serves the repository root, a push should trigger a deploy automatically.

## Supabase
Project URL and publishable key are in `supabase-config.js`. Publishable keys are intended to be exposed in browser apps; never add a secret/service-role key. Database schema, triggers, RPCs, storage bucket, and RLS policies are provisioned in Supabase.

## Important launch limitations
- The 18+ check validates the date of birth supplied at signup. It is self-attestation, not government-ID or third-party age verification. Do not advertise the service as independently age-verified.
- Reports are stored for review, but a staffed moderation queue, escalation process, and administrator tooling still need to be added before opening to the public.
- Email confirmation and password recovery must be tested in the Supabase Auth settings.
- Android availability is currently via the installable PWA; a Play Store Android package has not been built or published.
- Hosting, email delivery, storage, and database usage can exceed free-tier limits. A zero-cost service cannot be guaranteed.
