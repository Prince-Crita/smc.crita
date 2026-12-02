# SMC Task Management — Google Play compliance

Branch `feature/google-play-compliance`, prepared 1 December 2026. This is not a guarantee of Play approval.

**Status: READY AFTER MANUAL ACTIONS.** The code is prepared and tested, and the legal pages are complete. Still to do:
approve the pages, deploy this branch to the company server, sign the App Bundle and complete Play Console (section 9).

## 1. What the app is

- **Production:** the company server, `https://server.crita.in/client-trial/smc-task-management`. It runs nginx in
  front of the Next.js standalone app, with its PostgreSQL database configured on the server.
- **Android app:** a Capacitor 8 shell (`android/`, package `in.crita.smc`, label "SMC").
  - It opens **`https://server.crita.in/client-trial/smc-task-management/login`**, the same address the installed app
    already uses (`capacitor.config.ts` → `server.url`).
  - There is no native feature code and there are no Capacitor plugins.
- **Outside services:**
  - photos: AWS S3 `ap-south-2` (Hyderabad), private bucket;
  - visit-summary email: Resend, if `RESEND_API_KEY` is set on the server.
  - The production deployment has **no analytics**: Vercel Speed Insights is only rendered when there is no base path.
- **Accounts:** created only by administrators (executives by admins, admins by the super admin). There is no
  self-registration. Sign-in is email or mobile number plus password.
- **Start URL is `/login`, not the bare address.** `…/smc-task-management` (no trailing slash) is stuck in a redirect
  loop: nginx sends a 301 to `…/smc-task-management/`, and the app sends a 308 back. The app itself handles the bare
  address correctly (it redirects to `/login` or the dashboard).
  - Optional server fix, if the bare address should also work in browsers — add this beside the existing `location`
    block, then `sudo nginx -t && sudo systemctl reload nginx`:
    ```nginx
    location = /client-trial/smc-task-management {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    ```
- **Old Vercel deployment:** `smc-crita.vercel.app` (Neon database in Singapore) is still live. Until this branch, the
  repository's Capacitor config pointed there. It is **not** covered by this Privacy Policy; retire it, or keep it out
  of production use.

## 2. Legal pages (public, no sign-in, server-rendered HTML)

| Page | URL for Play Console |
|---|---|
| Privacy Policy | https://server.crita.in/client-trial/smc-task-management/privacy-policy |
| Terms & Conditions | https://server.crita.in/client-trial/smc-task-management/terms |
| Account Deletion (Play's deletion URL) | https://server.crita.in/client-trial/smc-task-management/account-deletion |

- **Live only after this branch is deployed** to the company server. Today these paths redirect to `/login`.
- **Tested** on a local company-server build (same base path): HTTP 200 without sign-in, readable with JavaScript off,
  phone and desktop widths, links carry the base path.
- **Where they are linked:**
  - the sign-in screen footer;
  - one line of links at the end of every screen after sign-in (the in-app route to deletion).
- **Company details:** all kept in `src/lib/legal/company.ts`, and **complete** — no placeholders remain.
  - **Verified from the app itself:** "SMC Audit Services" (in-app name) and "Shaabi Management Consultancy" (logo).
  - **Provided by the company (1 Dec 2026):**
    - registered name: Shaabi Management Consultancy;
    - address: 46, VIP Garden, Kangayam Road, Nallur, Tirupur – 641606 ("Tamil Nadu, India" added from GSTIN state
      code 33 and the PIN);
    - GSTIN: 33DEMPS1845Q1ZP;
    - phone: +91 63834 96153;
    - website: www.shaabi.net;
    - email: md@shaabi.net (support, privacy, grievances and deletion requests);
    - server location: India.
  - **Deliberately left out at the company's request, with factual wording instead:**
    - effective date: the pages show "Last updated: 1 December 2026";
    - named Grievance Officer: complaints go to md@shaabi.net;
    - fixed retention period: records are kept while SMC needs them;
    - deletion time limit;
    - courts: the Terms state only that the laws of India apply.

## 3. Data collected and why

| Data | Source | Purpose | Stored | Shared |
|---|---|---|---|---|
| Name, work email, mobile (optional), role, account status | Admin creates the account | Sign-in, assignment, records | Server database | Name appears in visit-summary emails to the client |
| Password (bcrypt hash only) | User / admin reset | Authentication | Server database | No |
| Session cookies (`smc_token` 8 h / 30 days; `smc_remember`), httpOnly | Sign-in | Keep the user signed in | Device (WebView) | No |
| Remembered account: id, name, role, sign-in identifier (no token or password) | "Remember Account", opt-in | Continue cards | Device localStorage | No |
| Sign-in/out log with IP address | Server | Security, audit | Server database | No |
| Visits, tasks, subtasks, reasons, notes, ratings, carry-forward, activity log | User actions | Field audit work, client reporting | Server database | Closing notes and task status go to the client by email |
| Attendance: punch in/out, working minutes, On Time/Late, notes | Executive | Attendance | Server database | No |
| Leave: date, full/half day, reason, status, admin comment | Executive / admin | Leave management | Server database | No |
| Visit photos (original file and metadata), name, size, uploader | Executive picks from the gallery | Evidence of the visit | S3 (private) | No |
| GPS latitude/longitude | Read server-side from the photo's EXIF, only if present | Verify the visit location | Server database | Sent to Google Maps only when an admin opens the map link |
| Client company contacts | Admins | Client management, report emails | Server database | Used as email recipients |
| Request logs (IP, browser, path) | nginx / server | Security, troubleshooting | Company server | No |

- **Location:** the app never reads device location. Android hides EXIF location from apps that lack
  `ACCESS_MEDIA_LOCATION`, so photos picked in the Android app may arrive without GPS. The server then stores none, and
  the location stamped on the image is still visible. No location permission was added.
- **What the app does not have:** advertising, advertising IDs, analytics or crash SDKs, or push notifications.
- **Photo uploads:** the S3 CORS rule allows `https://server.crita.in`. Verified with a read-only preflight check
  (HTTP 200, PUT allowed); this was the cause of the earlier "Photo upload failed" reports.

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

Collected = sent off the device. S3 and the email provider are service providers, so using them is not "sharing".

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
| App info and performance, Device or other IDs, Financial, Health, Messages, Contacts, Calendar, Audio, Files, Web browsing | No | — | — | — |

- **Encrypted in transit:** Yes.
- **Users can request deletion:** Yes. Deletion URL: the Account Deletion page in section 2.
- **Company must confirm first:**
  - whether `RESEND_API_KEY` is set on the company server. If it isn't, no email is sent and the two "Shared" answers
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

## 7. Compliance guard (mjmirza/app-store-compliance v2.5.5, run read-only)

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

- **How to build:** run `npx cap copy android`, which regenerates the git-ignored
  `android/app/src/main/assets/capacitor.config.json` from `capacitor.config.ts`. Then, in `android/`, run
  `gradlew bundleRelease`.
- **Builds produced:** `android/app/build/outputs/bundle/release/app-release.aab` (1.7 MB) and an unsigned APK, built
  with JDK 21 and AGP 8.13.
  - versionCode 1, versionName 1.0, targetSdk 36, minSdk 24.
  - Start URL inside the bundle: `https://server.crita.in/client-trial/smc-task-management/login`, cleartext off.
- **Signing:** the bundle is **unsigned**; there is no signing config and no keystore in the repo, by design. The company
  must create an upload key, keep it secret, sign the bundle and enrol in Play App Signing.
  - Executives already have a sideloaded APK with the same package name. If it was signed with a different key than the
    Play release, Android cannot update it: they must uninstall it once before installing from Play. Server data is
    unaffected; only the on-device remembered accounts are lost. If it used the same key, the Play versionCode must be
    higher than the installed one.
- **Emulator tests (Android 16, API 36):**
  - The R8 release opens the live company-server sign-in page with no crash.
  - A temporary build pointed at a local company-server build (same `…/smc-task-management/login` path; reverted
    afterwards) passed: sign-in, the legal pages, in-app Account Deletion, and the Photo Picker opening.

## 9. Manual actions before submission

**Company / legal approval**

1. Read the three pages and approve them. Optional legal review:
   - Indian IT Rules expect a named Grievance Officer; the pages give md@shaabi.net instead;
   - the GSTIN's PAN segment indicates a proprietorship, so legal may want the proprietor named.
2. Approve the account-deletion approach (section 6), or choose private distribution.
3. Confirm whether visit-summary email (Resend) is enabled on the company server.

**Deployment**

4. Merge and deploy this branch to the company server: no database change, a normal app deploy. Check that the three
   URLs in section 2 open over HTTPS without signing in.
5. Optional: apply the nginx fix in section 1 so the bare address also works in browsers.
6. Decide what happens to the old Vercel deployment (section 1).

**Play Console**

7. Use an organisation developer account if possible (otherwise run closed testing: 12 testers for 14 days). Complete
   developer identity verification.
8. Create the upload key, sign `app-release.aab`, and upload it to an internal or closed track first.
9. **Store listing:**
   - name;
   - short and full description;
   - 512×512 icon;
   - 1024×500 feature graphic;
   - phone screenshots taken from **demo data only**;
   - contact email md@shaabi.net, website www.shaabi.net, phone +91 63834 96153;
   - Privacy Policy URL (section 2).
10. **App access:** create dedicated reviewer accounts (one executive, one admin) holding demo client and visit data
    only, never real employees' credentials. Explain that starting a visit needs at least one JPG/PNG/WebP photo chosen
    from the gallery.
11. **App content:**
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
- `capacitor.config.ts` — start URL is the company server's `/login` (the Android copy is generated by `npx cap copy android`)
- `android/app/src/main/AndroidManifest.xml`, `android/app/src/main/res/xml/data_extraction_rules.xml` (new) — no backups
- `android/app/build.gradle` — R8 in release
- `GOOGLE_PLAY_COMPLIANCE.md`
