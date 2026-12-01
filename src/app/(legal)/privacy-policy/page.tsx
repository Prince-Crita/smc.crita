import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL, PROCESSORS } from "@/lib/legal/company";
import { LegalShell, Fact, H2, H3, P, UL } from "@/components/legal/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy — SMC Task Management",
  description:
    "How SMC Task Management (SMC Audit Services) collects, uses, stores and shares information about its executives, administrators and clients.",
};

// Every statement below describes what the application actually does. When the
// application changes what it collects or where it stores data, update this
// page in the same change.

export default function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy" current="/privacy-policy">
      <H2>1. Who we are and what this policy covers</H2>
      <P>
        {LEGAL.appName} is the internal field-visit, task, attendance and leave application of {LEGAL.serviceName} (
        {LEGAL.brandName}, &quot;SMC&quot;, &quot;we&quot;, &quot;us&quot;). Registered name:{" "}
        <Fact value={LEGAL.registeredName} what="registered legal name" />. Registered address:{" "}
        <Fact value={LEGAL.registeredAddress} what="registered office address" />.
      </P>
      <P>
        This policy applies to the {LEGAL.appName}{" "}Android app and to the same application opened in a web browser. The
        app is used only by SMC&apos;s executives and administrators. Accounts are created by SMC&apos;s administrators;
        nobody can register an account themselves.
      </P>

      <H2>2. Information we collect</H2>
      <P>
        We collect only what the app needs to run SMC&apos;s field audit work. For each kind of information, the table of
        purposes, storage and sharing is in sections 4 to 7.
      </P>

      <H3>2.1 Account information</H3>
      <UL>
        <li>Your name, work email address, mobile number (optional) and role (executive, administrator or super administrator).</li>
        <li>Whether your account is active.</li>
        <li>
          Your password. It is stored only as a one-way cryptographic hash (bcrypt); nobody, including administrators,
          can read it. Administrators can set a new password for you; they cannot see your current one.
        </li>
      </UL>

      <H3>2.2 Sign-in and session information</H3>
      <UL>
        <li>
          A session cookie that keeps you signed in. It cannot be read by scripts in the page and lasts 8 hours, or 30
          days if you tick &quot;Remember me&quot;.
        </li>
        <li>
          If you use &quot;Remember Account&quot;, a second protected cookie lists the accounts remembered on that device,
          and the device&apos;s own storage keeps each remembered account&apos;s internal account ID, name, role and the
          email or mobile number used to sign in, so it can show a &quot;Continue&quot; card. No password or session token is kept there. You can
          remove a remembered account from the sign-in screen at any time.
        </li>
        <li>
          A record of each sign-in and sign-out, with the date and time, your role, whether &quot;Remember me&quot; was
          used, and the IP address the request came from.
        </li>
      </UL>

      <H3>2.3 Work records</H3>
      <UL>
        <li>
          Company visits assigned to you or your team: the client, scheduled dates, when the visit was opened and
          closed, notes, the completion summary and rating.
        </li>
        <li>
          Tasks and subtasks: which were completed and when, answers such as the MD Meeting and MR Monthly Report
          confirmations, and the reasons you give for items not completed.
        </li>
        <li>Carry-forward requests for unfinished items, and their approval or rejection.</li>
        <li>An activity history of actions taken in the app (for example, a visit opened, a task completed, a visit closed).</li>
      </UL>

      <H3>2.4 Attendance</H3>
      <UL>
        <li>
          Your punch-in and punch-out times, working minutes, any note you add, and whether the punch-in was On Time or
          Late. The On Time/Late status is set automatically from the punch-in time according to SMC&apos;s attendance
          rules.
        </li>
      </UL>

      <H3>2.5 Leave</H3>
      <UL>
        <li>
          Leave requests: the date, full day or half day (first or second half), the reason you give, the status, and
          the reviewing administrator&apos;s comment. Please do not include health or other sensitive details in the
          reason unless they are needed.
        </li>
      </UL>

      <H3>2.6 Visit photographs and location</H3>
      <UL>
        <li>
          To start a company visit you must upload at least one photo (up to 10, JPG, PNG or WebP, up to 15 MB each).
          You take it beforehand with your own geotag camera app and choose it from your gallery.
        </li>
        <li>
          We store the image file as you choose it, including any metadata it contains, together with its file name,
          type, size, the upload time and who uploaded it.
        </li>
        <li>
          If the image file contains GPS coordinates in its metadata (EXIF), the server reads and stores that latitude
          and longitude with the photo. Android may remove location metadata from photos shared with apps, so the
          coordinates are not always present; a location printed on the photo by your camera app remains visible in
          the image itself.
        </li>
        <li>
          The app itself never accesses your device&apos;s location or GPS, in the foreground or in the background. The
          only location information it handles is what is already inside the photos you choose.
        </li>
      </UL>

      <H3>2.7 Client information</H3>
      <UL>
        <li>
          Details of SMC&apos;s client companies entered by administrators: company name and code, contact person,
          address, phone number, email address and the email addresses that receive visit reports.
        </li>
      </UL>

      <H3>2.8 Technical information</H3>
      <UL>
        <li>
          Our hosting providers record technical information about requests to the service (such as IP address,
          browser type and the page requested) in server logs used for security and troubleshooting.
        </li>
        <li>
          On the version of the app hosted with Vercel (the version the Android app opens), Vercel Speed Insights
          measures how quickly pages load. It does not use cookies or advertising identifiers.
        </li>
        <li>The app contains no advertising, no advertising identifiers and no third-party tracking or analytics SDKs.</li>
      </UL>

      <H2>3. Device permissions</H2>
      <UL>
        <li>The Android app requests only Internet access.</li>
        <li>
          It does not request camera, location, microphone, contacts, phone, SMS, notification or storage permissions.
        </li>
        <li>
          Photos are chosen through Android&apos;s own system picker, which gives the app access only to the photos you
          select.
        </li>
      </UL>

      <H2>4. Why we use this information</H2>
      <UL>
        <li>To let you sign in, keep you signed in, and protect accounts (account, sign-in and session information).</li>
        <li>
          To plan, assign, carry out, review and report on client audit visits and their tasks, including team visits
          and carry-forward of unfinished work (work records, photos, client information).
        </li>
        <li>
          To evidence that a visit took place at the client&apos;s location at the stated time (visit photographs and the
          GPS coordinates in them).
        </li>
        <li>To record attendance and working hours and to manage leave (attendance and leave).</li>
        <li>To keep the service secure, investigate problems and keep it running well (technical information, activity history).</li>
        <li>To meet legal obligations and resolve disputes.</li>
      </UL>
      <P>
        We do not use this information for advertising, we do not sell it, and we do not use it to build marketing
        profiles.
      </P>

      <H2>5. Who can see it and who we share it with</H2>
      <UL>
        <li>
          <strong>Within SMC.</strong>{" "}Administrators and super administrators can see executives&apos; work records,
          attendance, leave and photos. Executives see their own records and the visits they are assigned to, including
          team visits they are a member of.
        </li>
        <li>
          <strong>SMC&apos;s clients.</strong>{" "}When a visit is closed, a summary email can be sent to the client&apos;s
          report email addresses (and to SMC&apos;s administrator). It contains the visit number, client name, the
          executive&apos;s name, the dates, task completion status, the rating and the closing notes.
        </li>
        <li>
          <strong>Service providers</strong> who host and run the service for us and process data only on our
          instructions:
          <ul className="list-[circle] pl-5 mt-1.5 space-y-1">
            {PROCESSORS.map((p) => (
              <li key={p.name}>
                {p.name} — {p.role}.
              </li>
            ))}
          </ul>
        </li>
        <li>
          <strong>Maps.</strong>{" "}When an administrator opens a photo&apos;s location link, the coordinates are sent to
          Google Maps to display the map.
        </li>
        <li>
          <strong>Legal reasons.</strong> If required by law, or to protect the rights, safety or property of SMC, its
          personnel or others.
        </li>
      </UL>

      <H2>6. Where the information is stored</H2>
      <P>
        Application data is stored in a PostgreSQL database and visit photographs in a private Amazon S3 storage bucket.
        As listed above, the application servers and database used by the Android app are in Singapore and the
        photographs are stored in India. Visit summary emails are delivered through Resend, which may process them
        outside India. The same application is also available at a company-hosted address (server.crita.in); data for
        that address is stored on the server operated for SMC at{" "}
        <Fact value={null} what="location of the company-hosted server" />.
      </P>

      <H2>7. How long we keep it</H2>
      <UL>
        <li>
          The app does not delete records automatically after a fixed period. Work records, attendance, leave and photos
          are kept while SMC needs them for its business and to meet legal and contractual obligations.
        </li>
        <li>
          After an employee leaves SMC: <Fact value={LEGAL.retentionAfterExit} what="retention period after an employee leaves" />.
        </li>
        <li>Session cookies expire after 8 hours (30 days with &quot;Remember me&quot;) or when you sign out.</li>
        <li>Remembered accounts stay on the device until you remove them from the sign-in screen or clear the app&apos;s data.</li>
        <li>Links used to upload or view photos are temporary: upload links expire after 10 minutes and view links after 2 minutes.</li>
        <li>
          When an account is deleted, some records may be kept for the reasons explained on the{" "}
          <Link href="/account-deletion" className="text-[#25488e] font-semibold hover:underline">Account Deletion</Link> page.
        </li>
      </UL>

      <H2>8. How we protect it</H2>
      <UL>
        <li>All traffic between the app and the service uses HTTPS.</li>
        <li>Passwords are stored only as one-way hashes; session cookies cannot be read by page scripts.</li>
        <li>Access is limited by role, and every request is checked on the server.</li>
        <li>
          The photo storage is private. Photos are uploaded and opened only through short-lived signed links issued after
          the server checks that you may access that visit.
        </li>
      </UL>
      <P>No method of storage or transmission is completely secure, and we cannot guarantee absolute security.</P>

      <H2>9. Your choices and rights</H2>
      <P>Subject to applicable law, including India&apos;s Digital Personal Data Protection Act, 2023, you can ask us to:</P>
      <UL>
        <li>tell you what personal data we hold about you and give you access to it;</li>
        <li>correct or update inaccurate data (administrators can update your name, email and mobile number);</li>
        <li>
          delete your account and personal data — see the{" "}
          <Link href="/account-deletion" className="text-[#25488e] font-semibold hover:underline">Account Deletion</Link> page;
        </li>
        <li>address a complaint about how your data is handled.</li>
      </UL>
      <P>
        Send requests to <Fact value={LEGAL.privacyEmail} what="privacy contact email" /> or ask your SMC administrator.
        We will verify your identity before acting on a request.
      </P>

      <H2>10. Children</H2>
      <P>
        The app is a workplace tool for SMC&apos;s personnel. It is not intended for anyone under 18, and accounts are
        created only for SMC&apos;s executives and administrators.
      </P>

      <H2>11. Changes to this policy</H2>
      <P>
        We will update this page when the app or our practices change, and change the &quot;Last updated&quot; date
        above. Significant changes will also be communicated to users through SMC.
      </P>

      <H2>12. Contact and Grievance Officer</H2>
      <UL>
        <li>Privacy contact: <Fact value={LEGAL.privacyEmail} what="privacy contact email" /></li>
        <li>Grievance Officer: <Fact value={LEGAL.grievanceOfficer} what="Grievance Officer name and designation" /></li>
        <li>Postal address: <Fact value={LEGAL.registeredAddress} what="registered office address" /></li>
      </UL>
    </LegalShell>
  );
}
