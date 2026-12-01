/**
 * Facts the public legal pages (/privacy-policy, /terms, /account-deletion) state
 * about the business. One place, so a correction is a one-line change.
 *
 * VERIFIED in the application itself:
 *   brandName    — the logo (public/logo.png) and the logo alt text
 *   serviceName  — the name the app shows in its header and login footer
 *
 * PROVIDED BY THE COMPANY (1 December 2026): registeredName, registeredAddress,
 * gstin, contactPhone, website.
 *
 * `null` = REQUIRED BUSINESS INPUT that is not recorded anywhere in this
 * repository. The pages render a clearly marked "to be provided" notice for
 * each null value instead of inventing one. Every null must be filled in and
 * approved by the company before the Privacy Policy URL is given to Google
 * Play (see GOOGLE_PLAY_COMPLIANCE.md).
 */
export const LEGAL = {
  appName: "SMC Task Management",
  brandName: "Shaabi Management Consultancy",
  serviceName: "SMC Audit Services",

  /** Registered legal name. */
  registeredName: "Shaabi Management Consultancy" as string | null,
  /** Registered office address. */
  registeredAddress: "46, VIP Garden, Kangayam Road, Nallur, Tirupur – 641606, Tamil Nadu, India" as string | null,
  /** GST registration number. */
  gstin: "33DEMPS1845Q1ZP",
  /** Business phone number (shown as +91 63834 96153). */
  contactPhone: "+91 63834 96153",
  /** Company website. */
  website: "https://www.shaabi.net",
  /** Mailbox that handles privacy, data-access and deletion requests. */
  privacyEmail: null as string | null,
  /** Support contact shown on the Play listing. */
  supportEmail: null as string | null,
  /** Grievance Officer name and designation (Indian IT Rules / DPDP Act). */
  grievanceOfficer: null as string | null,
  /** Governing law and courts, e.g. "the laws of India; courts at <city>". */
  jurisdiction: null as string | null,
  /** How long personal data is kept after an employee leaves. */
  retentionAfterExit: null as string | null,
  /** Developer name exactly as shown on the Google Play store listing. */
  playDeveloperName: null as string | null,
  /** How quickly a verified deletion request is completed, e.g. "within 30 days". */
  deletionTimeframe: null as string | null,
  /** Country/region where the company server (application + database) is located. */
  serverLocation: null as string | null,
  /** Date the published version takes effect. */
  effectiveDate: null as string | null,

  /** Date this text was last revised. */
  lastUpdated: "1 December 2026",
} as const;

/** The public legal pages, in display order. */
export const LEGAL_PAGES = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/account-deletion", label: "Account Deletion" },
] as const;

/** The production address of the application (the Android app opens its /login). */
export const PRODUCTION_HOST = "server.crita.in/client-trial/smc-task-management";

/**
 * Outside services the production deployment uses (read from the deployment
 * configuration: the company-server env template, the S3 settings and
 * lib/email/mailer.ts). The application and its database run on the company
 * server itself. Update this list if the hosting changes.
 */
export const PROCESSORS = [
  {
    name: "Amazon Web Services (S3)",
    role: "stores visit photographs, in the Asia Pacific (Hyderabad, India) region",
  },
  {
    name: "Resend",
    role: "delivers the visit summary emails sent when a visit is closed",
  },
] as const;
