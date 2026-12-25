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

## Account controls and moderation

- Password recovery uses Supabase Auth email recovery. The app handles the PASSWORD_RECOVERY event and lets a member set a new password.
- Members can delete their account from the profile panel. The app attempts to remove the member's avatar files and calls the self-service account-deletion RPC; related database records cascade with the Auth user.
- Moderation reports are available only through the admin RPCs. The moderation queue is shown only when the signed-in user's Supabase Auth app_metadata claim kindred_admin is the boolean true.
- Admin RPCs can review/close reports and suspend/reinstate members. Suspension is enforced by database policies for discovery, matches, conversations, messages, and avatar access.
- Admin actions are recorded in the private private.moderation_actions table. Admin data is not exposed directly to ordinary authenticated users.

### Configure the first administrator

No administrator is assigned by default. After creating and confirming the operator's own account, an authorized project owner must set this Auth user's app_metadata claim to kindred_admin=true. Set it through the Supabase Dashboard's Auth user management or a trusted server-side admin process. Do not put a service-role key in the browser or expose it in this repository. Sign out and back in (or refresh the session) after changing app metadata so the new JWT contains the claim. The Moderation navigation item should then appear. Never grant this claim to an ordinary member.

### Before opening to the public

- Configure and test Supabase email confirmation, password recovery, allowed redirect URLs, and sender deliverability.
- Assign at least one accountable administrator and staff the moderation queue; define escalation and response-time coverage.
- Review legal.html with counsel and add the operator's legal identity and support contact before launch.
- Complete real-account testing for signup, email confirmation, profile photo upload, like/match, messaging, report, block, suspension, recovery, and account deletion.
- Independently verify the 18+ age assurance approach. The current implementation checks a supplied date of birth only; it is not identity verification.
- Test the PWA install and offline behavior on target Android devices. A native Play Store package and iOS App Store listing are not included.
- Review current free-tier limits and service terms. The project does not guarantee zero operating cost.
