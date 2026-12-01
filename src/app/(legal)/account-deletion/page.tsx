import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL } from "@/lib/legal/company";
import { LegalShell, Fact, H2, P, UL, PhoneLink } from "@/components/legal/LegalShell";

export const metadata: Metadata = {
  title: "Account Deletion — SMC Task Management",
  description: "How to request deletion of your SMC Task Management account and data, and what is deleted or kept.",
};

// Describes what the backend can actually do today: deactivate any account,
// and fully delete an account that has no work records attached (together
// with its sign-in history and attendance). An account linked to work records
// cannot be removed without breaking those records, so it is deactivated and
// the records are kept, as stated below.

export default function AccountDeletionPage() {
  return (
    <LegalShell title="Account Deletion" current="/account-deletion">
      <P>
        This page explains how to request deletion of your account in the <strong>{LEGAL.appName}</strong> app by{" "}
        <strong>
          <Fact value={LEGAL.playDeveloperName} what="developer name as shown on Google Play" />
        </strong>{" "}
        ({LEGAL.serviceName}), and what happens to your data.
      </P>

      <H2>How to request deletion</H2>
      <UL>
        <li>
          <strong>From the app:</strong> after signing in, open <strong>Account Deletion</strong> from the links at the
          bottom of any screen (also shown on the sign-in screen). It brings you to this page.
        </li>
        <li>
          <strong>By email:</strong> write to <Fact value={LEGAL.privacyEmail} what="privacy contact email" />{" "}from the
          email address registered with your account, with the subject &quot;Account deletion request&quot;. Include your
          name and the email address or mobile number you sign in with. Never send your password.
        </li>
        <li>
          <strong>By phone:</strong> call {LEGAL.brandName} on <PhoneLink />.
        </li>
        <li>
          <strong>Through SMC:</strong> you can also ask your SMC administrator, who will record the request.
        </li>
      </UL>
      <P>
        We verify that the request comes from the account holder before acting on it, and complete verified requests{" "}
        <Fact value={LEGAL.deletionTimeframe} what="time limit for completing a request" />.
      </P>

      <H2>What happens to your account and data</H2>
      <UL>
        <li>
          <strong>Your account is deactivated first,</strong> so it can no longer be used to sign in.
        </li>
        <li>
          <strong>If it is an executive account with no work records</strong> (no visits, team-visit memberships,
          assigned clients, leave requests, carry-forward approvals or other recorded work), we delete the account
          together with its sign-in history and attendance records.
        </li>
        <li>
          <strong>If the account is linked to work records, or is an administrator account,</strong>{" "}the work records
          are SMC&apos;s business records and are kept (see below). The account stays deactivated and cannot be used, and
          your name remains on those historical records. Retention period:{" "}
          <Fact value={LEGAL.retentionAfterExit} what="retention period after an employee leaves" />.
        </li>
      </UL>

      <H2>Data that may be kept, and why</H2>
      <UL>
        <li>
          Visits, tasks, client reports, visit photographs, leave and carry-forward records, and the activity history of
          that work — because they are SMC&apos;s business records, are reported to clients, and may be needed to meet
          legal, audit and contractual obligations.
        </li>
        <li>Records needed for security, fraud prevention or to resolve disputes.</li>
      </UL>
      <P>
        These records are protected and handled as described in the{" "}
        <Link href="/privacy-policy" className="text-[#25488e] font-semibold hover:underline">Privacy Policy</Link>.
      </P>

      <H2>Data on your device</H2>
      <UL>
        <li>Remove a remembered account from the sign-in screen at any time.</li>
        <li>Uninstalling the app, or clearing its data, removes everything the app stored on the device.</li>
      </UL>
    </LegalShell>
  );
}
