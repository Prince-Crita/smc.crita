# SMC Task Management — Google Play compliance

Branch `feature/google-play-compliance`, prepared 1 December 2026. This is not a guarantee of Play approval.

**Status: READY AFTER MANUAL ACTIONS.** The code is prepared and tested. The company still has to supply its legal
details, deploy this branch, sign the App Bundle and complete Play Console (section 9).

## 1. What the app is

- **Android app:** a Capacitor 8 shell (`android/`, package `in.crita.smc`, label "SMC").
  - It opens the hosted web app at `https://smc-crita.vercel.app` (`capacitor.config.ts` → `server.url`).
  - There is no native feature code and there are no Capacitor plugins.
- **Web app:** Next.js on Vercel (functions in `sin1`, Singapore) with a Neon PostgreSQL database (`ap-southeast-1`,
  Singapore).
- **Other services:**
  - photos: AWS S3, `ap-south-2` (Hyderabad);
  - visit-summary email: Resend;
  - page-load metrics on the Vercel host only: Vercel Speed Insights.
- **Second deployment:** the same app also runs at `https://server.crita.in/client-trial/smc-task-management`.
- **Accounts:** created only by administrators (executives by admins, admins by the super admin). There is no
  self-registration. Sign-in is email or mobile number plus password.

## 2. Legal pages (public, no sign-in, server-rendered HTML)

| Page | Path | URL on the host the Android app opens |
|---|---|---|
| Privacy Policy | `/privacy-policy` | https://smc-crita.vercel.app/privacy-policy |
| Terms & Conditions | `/terms` | https://smc-crita.vercel.app/terms |
| Account Deletion (Play's deletion URL) | `/account-deletion` | https://smc-crita.vercel.app/account-deletion |

- **Company-server equivalents:** `https://server.crita.in/client-trial/smc-task-management/` + the same paths. The base
  path is handled automatically.
- **Live only after this branch is deployed.** Today both hosts answer these paths with a redirect to `/login`.
- **Where they are linked:**
  - the sign-in screen footer;
  - one line of links at the end of every screen after sign-in (the in-app route to deletion).
- **Company details:** every value the repository cannot verify lives in `src/lib/legal/company.ts`. It is shown on the
  pages as a marked "[To be provided by SMC Audit Services: …]" notice and never invented.
  - **Verified from the app itself:** "SMC Audit Services" (in-app name) and "Shaabi Management Consultancy" (logo).

## 3. Data collected and why

| Data | Source | Purpose | Stored | Shared |
|---|---|---|---|---|
| Name, work email, mobile (optional), role, account status | Admin creates the account | Sign-in, assignment, records | Database | Name appears in visit-summary emails to the client |
| Password (bcrypt hash only) | User / admin reset | Authentication | Database | No |
| Session cookies (`smc_token` 8 h / 30 days; `smc_remember`), httpOnly | Sign-in | Keep the user signed in | Device (WebView) | No |
| Remembered account: id, name, role, sign-in identifier (no token or password) | "Remember Account", opt-in | Continue cards | Device localStorage | No |
| Sign-in/out log with IP address | Server | Security, audit | Database | No |
| Visits, tasks, subtasks, reasons, notes, ratings, carry-forward, activity log | User actions | Field audit work, client reporting | Database | Closing notes and task status go to the client by email |
| Attendance: punch in/out, working minutes, On Time/Late, notes | Executive | Attendance | Database | No |
| Leave: date, full/half day, reason, status, admin comment | Executive / admin | Leave management | Database | No |
| Visit photos (original file and metadata), name, size, uploader | Executive picks from the gallery | Evidence of the visit | S3 (private) | No |
| GPS latitude/longitude | Read server-side from the photo's EXIF, only if present | Verify the visit location | Database | Sent to Google Maps only when an admin opens the map link |
| Client company contacts | Admins | Client management, report emails | Database | Used as email recipients |
| Request logs; page-load metrics (Vercel host only, no cookies) | Hosting | Security, performance | Vercel | No |

- **Location:** the app never reads device location. Android hides EXIF location from apps that lack
  `ACCESS_MEDIA_LOCATION`, so photos picked in the Android app may arrive without GPS. The server then stores none, and
  the location stamped on the image is still visible. No location permission was added.
- **What the app does not have:** advertising, advertising IDs, analytics or crash SDKs, or push notifications.

## 4. Android permissions (merged manifest of the release build)

| Permission | Why | Assessment |
|---|---|---|
| `INTERNET` | Load the hosted app | Required |
| `in.crita.smc.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` | Added by AndroidX for internal broadcast receivers | Signature-level and app-internal; not user-facing |

- **Not requested:** camera, location (foreground or background), media or storage, notifications, contacts,
  microphone, phone or SMS.
- **Photos:** "Add Photos" opens Android's system Photo Picker ("This app can only access the photos you select"),
  which needs no permission. Verified on Android 16.
- **Exported components:** only the launcher activity. The FileProvider is not exported; the AndroidX profile-installer
  receiver is protected by `DUMP`.
- **Network:** no cleartext traffic; the target is HTTPS only. There are no deep links.
- **SDK levels:** `targetSdk` 36 meets Play's requirement for new apps and updates since 31 Aug 2026; `minSdk` 24.

## 5. Data Safety form — recommended answers

Collected = sent off the device. Hosting, database, S3 and email providers are service providers, so using them is not
"sharing".

| Play category / type | Collected | Shared | Required? | Purposes |
|---|---|---|---|---|
| Personal info → Name | Yes | **Yes**, if visit emails are enabled (client report recipients) | Required | App functionality, Account management |
| Personal info → Email address | Yes | No | Required | App functionality, Account management |
| Personal info → Phone number | Yes | No | Optional | App functionality, Account management |
| Personal info → User IDs | Yes | No | Required | App functionality, Account management |
| Personal info → Other info (attendance, leave records) | Yes | No | Required | App functionality |
| Location → Precise location (photo EXIF GPS) | Yes | No | Required | App functionality |
| Photos and videos → Photos | Yes | No | Required | App functionality |
| App activity → App interactions (activity and sign-in log) | Yes | No | Required | App functionality, Fraud prevention / security |
| App activity → Other user-generated content (notes, reasons) | Yes | **Yes**, closing notes in visit emails | Required | App functionality |
| App info and performance → Other app performance data (Speed Insights) | Yes | No | Required | Analytics |
| Device or other IDs, Financial, Health, Messages, Contacts, Calendar, Audio, Files, Web browsing | No | — | — | — |

- **Encrypted in transit:** Yes.
- **Users can request deletion:** Yes. Deletion URL: `/account-deletion` (section 6).
- **Company must confirm first:**
  - whether `RESEND_API_KEY` is set on the production host. If it isn't, no email is sent and the two "Shared" answers
    become "No";
  - legal review of whether sign-in IP logging should be declared. Google lists no IP data type; it is disclosed in the
    Privacy Policy.

## 6. Account deletion

- **Does it apply?** Play requires a deletion path "if your app allows users to create an account from within your
  app". The only exemptions are permanently private and enterprise device-management apps.
  - Admins create accounts inside this app, and the listing will be public, so we treat the requirement as applicable.
  - Alternative (company decision): publish it as a **private app** to SMC's own Managed Google Play organisation. The
    app is used only by SMC staff.
- **Implemented:**
  - the public `/account-deletion` page, which names the app and developer and covers how to request deletion, what is
    deleted and what is kept, and why;
  - links to it from the sign-in screen and from inside the app after sign-in;
  - requests are fulfilled by SMC admins.
- **What the backend can do today:**
  - deactivate any account;
  - fully delete an **executive** account with no work records (removes the account, its sign-in log and attendance);
  - executives with work records cannot be deleted (409);
  - **admin accounts have no delete, only deactivate.**
- **Gap (needs company approval before building):** an admin "close and anonymise account" operation.
  - What it does: deactivate the account, replace name/email/phone with placeholders, invalidate the password, and
    delete sign-in logs (IP addresses). Visits, tasks and photos stay attached to the anonymised account.
  - The company must also decide on attendance and leave retention.
  - No schema change is needed.
  - Until this exists, a reviewer could consider "deactivate and keep the name" insufficient. The deletion page states
    plainly what happens today.

## 7. Compliance guard (mjmirza/app-store-compliance v2.5.5, run once, read-only)

| Finding | Before | After | Resolution |
|---|---|---|---|
| ANDROID-INSECURE-BACKUP (high) | Flagged | Cleared | `allowBackup="false"` + `data_extraction_rules.xml` (cloud backup and device-to-device transfer excluded) |
| ANDROID-R8-OPTIMIZATION-MISSING (high) | Flagged | Cleared | R8 + resource shrinking in release; Capacitor's keep rules apply; tested on Android 16 |
| GOOGLE-MISSING-PRIVACY-POLICY (high) | Flagged | Cleared | `/privacy-policy`, `/terms`, `/account-deletion` |
| WEB-COOKIE-CONSENT (critical) | Flagged | Flagged | **False positive.** The flagged line only *reads* the session cookie. Both cookies are strictly necessary and httpOnly; there are no tracking cookies. |
| WEB-LOCAL-STORAGE (high) | Flagged | Flagged | **False positive.** The flagged line is a comment saying no token is stored. What is stored is disclosed (section 3). |
| WEB-SESSION-STORAGE (high) | Flagged | Flagged | **False positive.** sessionStorage is not used; the flagged line is a comment. |
| GOOGLE-12-TESTER-RULE (medium) | Flagged | Flagged | Manual: applies only to *personal* developer accounts created after 13 Nov 2023 (12 testers × 14 days) |

**Further notes:**
- `server.url` is documented by Capacitor as "not intended for use in production". It is how this app works today. Keep
  it, or later bundle a native shell. That is a company decision.
- `server.errorPath` (an offline page) was **not** added: Capacitor also shows it on any HTTP error page, which would
  hide normal "not found" pages. Without it, an offline launch shows Android's standard "Webpage not available" screen.

## 8. Release build

- **Builds produced:** `android/app/build/outputs/bundle/release/app-release.aab` (1.7 MB) and an unsigned APK, built
  with JDK 21 and AGP 8.13.
  - versionCode 1, versionName 1.0, targetSdk 36, minSdk 24.
  - The bundle contains the production config (`https://smc-crita.vercel.app`, cleartext off).
- **Signing:** the bundle is **unsigned**; there is no signing config and no keystore in the repo, by design. The company
  must create an upload key, keep it secret, sign the bundle and enrol in Play App Signing.
- **Emulator test (Android 16, API 36):** the R8 release opens the live sign-in page with no crash.
  - A temporary local-test build (later reverted) also passed: sign-in, legal pages, in-app Account Deletion, and the
    Photo Picker opening.

## 9. Manual actions before submission

**Company / legal approval**

1. Fill in every `null` in `src/lib/legal/company.ts`:
   - registered legal name and address;
   - privacy and support emails;
   - Grievance Officer;
   - governing law and courts;
   - retention after an employee leaves;
   - deletion time limit;
   - effective date;
   - Play developer name.

   Have the legal team approve all three pages.
2. Decide the production host the Android app should open: the Vercel host as today, or the company server. Then update
   `PROCESSORS` and the hosting text in the Privacy Policy if needed, and state the company server's location.
3. Approve the account-deletion approach (section 6), or choose private distribution.
4. Confirm whether visit-summary email (Resend) is enabled in production.

**Deployment**

5. Merge and deploy this branch to the host(s). Check that `/privacy-policy`, `/terms` and `/account-deletion` open over
   HTTPS without signing in.

**Play Console**

6. Use an organisation developer account if possible (otherwise run closed testing: 12 testers for 14 days). Complete
   developer identity verification.
7. Create the upload key, sign `app-release.aab`, and upload it to an internal or closed track first.
8. **Store listing:**
   - name;
   - short and full description;
   - 512×512 icon;
   - 1024×500 feature graphic;
   - phone screenshots taken from **demo data only**;
   - support email;
   - Privacy Policy URL.
9. **App access:** create dedicated reviewer accounts (one executive, one admin) holding demo client and visit data only,
   never real employees' credentials. Explain that starting a visit needs at least one JPG/PNG/WebP photo chosen from
   the gallery.
10. **App content:**
    - Data Safety (section 5), with the deletion URL;
    - Ads: No;
    - Target audience: 18+;
    - content rating questionnaire;
    - category: Business;
    - countries: India.

## 10. Files changed on this branch

- `src/lib/legal/company.ts`, `src/components/legal/LegalShell.tsx`, `src/components/legal/LegalLinks.tsx` (new)
- `src/app/(legal)/privacy-policy/page.tsx`, `src/app/(legal)/terms/page.tsx`, `src/app/(legal)/account-deletion/page.tsx` (new)
- `src/proxy.ts` — the three paths are public
- `src/components/auth/LoginForm.tsx` — links under the existing footer
- `src/app/(dashboard)/layout.tsx` — links at the end of the page content
- `android/app/src/main/AndroidManifest.xml`, `android/app/src/main/res/xml/data_extraction_rules.xml` (new) — no backups
- `android/app/build.gradle` — R8 in release
- `GOOGLE_PLAY_COMPLIANCE.md`
