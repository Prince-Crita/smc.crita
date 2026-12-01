import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL } from "@/lib/legal/company";
import { LegalShell, Fact, H2, P, UL, PhoneLink, WebsiteLink } from "@/components/legal/LegalShell";

export const metadata: Metadata = {
  title: "Terms & Conditions — SMC Task Management",
  description: "Terms for using SMC Task Management, the field-visit, task, attendance and leave app of SMC Audit Services.",
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms & Conditions" current="/terms">
      <H2>1. About these terms</H2>
      <P>
        These terms govern the use of {LEGAL.appName} (the &quot;app&quot;), provided by {LEGAL.serviceName} (
        {LEGAL.brandName}, &quot;SMC&quot;) for its executives and administrators. Registered name:{" "}
        <Fact value={LEGAL.registeredName} what="registered legal name" />. By signing in you agree to these terms. They
        add to, and do not replace, your employment or engagement terms with SMC and SMC&apos;s policies.
      </P>

      <H2>2. Who may use the app</H2>
      <UL>
        <li>Only people SMC has authorised. Accounts are created by SMC&apos;s administrators; you cannot register yourself.</li>
        <li>Executives use the app for their assigned visits, tasks, attendance and leave.</li>
        <li>
          Administrators manage clients, executives, visits, task configuration, leave approvals, carry-forward approvals
          and reports, within the permissions of their role.
        </li>
      </UL>

      <H2>3. Your account and its security</H2>
      <UL>
        <li>Keep your password confidential and do not let anyone else use your account.</li>
        <li>
          Use &quot;Remember me&quot; and &quot;Remember Account&quot; only on a device that is yours and that you keep
          locked.
        </li>
        <li>Sign out on shared devices, and tell your administrator at once if you think your account has been misused.</li>
        <li>You are responsible for actions taken through your account.</li>
      </UL>

      <H2>4. Using the app</H2>
      <P>Use the app only for SMC&apos;s work and as intended:</P>
      <UL>
        <li>
          <strong>Visits.</strong> Open a visit only when you are carrying it out, record it truthfully, and close it
          when the work is done. Team visits are shared by the lead and the members assigned to them.
        </li>
        <li>
          <strong>Tasks.</strong> Mark tasks and subtasks complete only when they are actually done. Give a genuine
          reason for anything not completed, and answer required confirmations (such as the MD Meeting or MR Monthly
          Report) accurately.
        </li>
        <li>
          <strong>Carry-forward.</strong> Unfinished items may be carried forward to a later visit, subject to
          administrator approval.
        </li>
        <li>
          <strong>Attendance.</strong>{" "}Punch in and out yourself, at the time you actually start and finish work. The
          app records the times and marks each punch-in On Time or Late according to SMC&apos;s attendance rules.
        </li>
        <li>
          <strong>Leave.</strong> Request full-day or half-day leave through the app with a true reason. A request takes
          effect only when an administrator approves it.
        </li>
      </UL>

      <H2>5. Visit photographs</H2>
      <UL>
        <li>At least one photograph is required to start a visit.</li>
        <li>
          Photos must be genuine photos you took at the client&apos;s location for that visit, using your geotag camera
          app. Do not upload photos from another place, time or visit.
        </li>
        <li>Do not edit photos or their location data, and do not upload photos unrelated to the visit.</li>
      </UL>

      <H2>6. Accuracy of information</H2>
      <P>
        Records in the app are used for client reporting, attendance and SMC&apos;s business decisions. Everything you
        enter or upload must be accurate and complete. Deliberately false entries may be treated as misconduct under
        SMC&apos;s policies.
      </P>

      <H2>7. Prohibited use</H2>
      <UL>
        <li>Accessing, or trying to access, accounts, data or functions you are not authorised for.</li>
        <li>Entering false attendance, visit, task, leave or photo information, or doing so on someone else&apos;s behalf.</li>
        <li>Copying, downloading or sharing client or employee information outside SMC&apos;s work.</li>
        <li>Interfering with the app&apos;s security or operation, or uploading malicious files.</li>
        <li>Using the app for any unlawful purpose.</li>
      </UL>

      <H2>8. Ownership of records</H2>
      <P>
        The app and the business records in it — visits, tasks, client information, reports, attendance and leave
        records, and visit photographs — are SMC&apos;s business records. How personal information in them is handled
        is explained in the <Link href="/privacy-policy" className="text-[#25488e] font-semibold hover:underline">Privacy Policy</Link>.
      </P>

      <H2>9. Suspension and closure of accounts</H2>
      <UL>
        <li>
          SMC may deactivate or remove an account, for example when someone leaves SMC, no longer needs access, or
          breaches these terms.
        </li>
        <li>
          You can ask for your account to be deleted as described on the{" "}
          <Link href="/account-deletion" className="text-[#25488e] font-semibold hover:underline">Account Deletion</Link> page.
        </li>
      </UL>

      <H2>10. Availability</H2>
      <P>
        The app needs an internet connection. It may be unavailable at times for maintenance, updates or reasons outside
        SMC&apos;s control, and features may change as SMC&apos;s needs change.
      </P>

      <H2>11. Liability</H2>
      <P>
        The app is provided as a work tool. To the extent permitted by law, SMC is not liable for loss caused by
        interruptions, delays or errors in the app, or by misuse of an account by its holder. Nothing in these terms
        limits any liability that cannot be limited under applicable law.
      </P>

      <H2>12. Changes to these terms</H2>
      <P>
        SMC may update these terms. The &quot;Last updated&quot; date above shows the current version, and significant
        changes will be communicated through SMC.
      </P>

      <H2>13. Governing law</H2>
      <P>
        <Fact value={LEGAL.jurisdiction} what="governing law and courts with jurisdiction" />
      </P>

      <H2>14. Contact</H2>
      <UL>
        <li>Support: <Fact value={LEGAL.supportEmail} what="support contact email" /></li>
        <li>Postal address: <Fact value={LEGAL.registeredAddress} what="registered office address" /></li>
        <li>Phone: <PhoneLink /></li>
        <li>Website: <WebsiteLink /></li>
      </UL>
    </LegalShell>
  );
}
