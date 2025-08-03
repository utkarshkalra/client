export interface SubNavItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string | null;
  isALink: boolean;
  hasDropdown: boolean;
  subItems?: SubNavItem[];
}

export interface ServiceData {
  title: string;
  description: string;
  features: string[];
  process: string[];
  documents: string[];
  pricing: string;
  duration: string;
}

export const navigationItems: NavItem[] = [
  {
    label: "Startup",
    href: null,
    isALink: false,
    hasDropdown: true,
    subItems: [
      {
        href: "/services/proprietorship",
        label: "Sole Proprietorship",
      },
      {
        href: "/services/partnership",
        label: "Business Partnership",
      },
      {
        href: "/services/one-person-company",
        label: "One Person Company (OPC)",
      },
      {
        href: "/services/llp",
        label: "LLP (Limited Liability)",
      },
      {
        href: "/services/private-limited",
        label: "Private Limited Company",
      },
      {
        href: "/services/section-8",
        label: "Non-Profit Company (Section 8)",
      },
      {
        href: "/services/trust-registration",
        label: "Trust Formation",
      },
      {
        href: "/services/public-limited",
        label: "Public Limited Company",
      },
      {
        href: "/services/producer-company",
        label: "Farmer Producer Company",
      },
      {
        href: "/services/indian-subsidiary",
        label: "Indian Branch Setup",
      },
    ],
  },
  {
    label: "Registrations",
    href: null,
    isALink: false,
    hasDropdown: true,
    subItems: [
      {
        label: "Start a Business (Startup India)",
        href: "/services/startup-india",
      },
      { label: "Get a Trade License", href: "/services/trade-license" },
      {
        label: "Register for FSSAI (Food Safety)",
        href: "/services/fssai-registration",
      },
      { label: "Apply for FSSAI License", href: "/services/fssai-license" },
      { label: "Halal Certification", href: "/services/halal-license" },
      {
        label: "ICEGATE Registration (Customs Portal)",
        href: "/services/icegate-registration",
      },
      {
        label: "Import Export Code (IEC)",
        href: "/services/import-export-code",
      },
      {
        label: "Get a Legal Entity Identifier (LEI)",
        href: "/services/lei-code",
      },
      { label: "ISO Certification", href: "/services/iso-registration" },
      {
        label: "PF Registration (Employee Benefits)",
        href: "/services/pf-registration",
      },
      {
        label: "ESI Registration (Medical Benefits)",
        href: "/services/esi-registration",
      },
      {
        label: "Professional Tax Registration",
        href: "/services/professional-tax",
      },
      {
        label: "RCMC Registration (Export Promotion)",
        href: "/services/rcmc-registration",
      },
      { label: "TN RERA Agent Registration", href: "/services/tn-rera" },
      { label: "Get 12A & 80G Tax Exemption", href: "/services/12a-80g" },
      {
        label: "Apply for 12A (NGO Tax Exemption)",
        href: "/services/12a-registration",
      },
      {
        label: "Apply for 80G (Donor Tax Exemption)",
        href: "/services/80g-registration",
      },
      {
        label: "APEDA Registration (Agri Export)",
        href: "/services/apeda-registration",
      },
      {
        label: "Barcode Registration (For Products)",
        href: "/services/barcode-registration",
      },
      {
        label: "BIS Certification (Quality Standard)",
        href: "/services/bis-registration",
      },
      {
        label: "Certificate of Incumbency",
        href: "/services/certificate-incumbency",
      },
      {
        label: "Darpan Registration (NGOs)",
        href: "/services/darpan-registration",
      },
      { label: "Get a Digital Signature", href: "/services/digital-signature" },
      { label: "Shop Establishment License", href: "/services/shop-act" },
      { label: "Apply for a Drug License", href: "/services/drug-license" },
      {
        label: "Udyam Registration (MSME)",
        href: "/services/udyam-registration",
      },
      {
        label: "FCRA Registration (Foreign Donations)",
        href: "/services/fcra-registration",
      },
      { label: "Get a Fire Safety License", href: "/services/fire-license" },
    ],
  },
  {
    label: "Trademark",
    href: null,
    isALink: false,
    hasDropdown: true,
    subItems: [
      {
        label: "Register a Trademark",
        href: "/services/trademark-registration",
      },
      {
        label: "Respond to Trademark Objection",
        href: "/services/trademark-objection",
      },
      {
        label: "Get Trademark Certificate",
        href: "/services/trademark-certificate",
      },
      {
        label: "File Trademark Opposition",
        href: "/services/trademark-opposition",
      },
      {
        label: "Attend Trademark Hearing",
        href: "/services/trademark-hearing",
      },
      {
        label: "Rectify Trademark Errors",
        href: "/services/trademark-rectification",
      },
      {
        label: "Trademark Infringement Notice",
        href: "/services/tm-infringement",
      },
      { label: "Renew Trademark", href: "/services/trademark-renewal" },
      {
        label: "Transfer Trademark Ownership",
        href: "/services/trademark-transfer",
      },
      {
        label: "Fast-Track Trademark Registration",
        href: "/services/expedited-tm",
      },

      { label: "Logo Design Services", href: "/services/logo-designing" },
      {
        label: "Register a Design (Product/Logo)",
        href: "/services/design-registration",
      },
      {
        label: "Respond to Design Objection",
        href: "/services/design-objection",
      },
      { label: "Register Copyright", href: "/services/copyright-registration" },
      {
        label: "Respond to Copyright Objection",
        href: "/services/copyright-objection",
      },
      { label: "Register a Patent", href: "/services/patent-registration" },
      {
        label: "Trademark Protection Services",
        href: "/services/trademark-protection",
      },
    ],
  },
  {
    label: "GST",
    href: null,
    isALink: false,
    hasDropdown: true,
    subItems: [
      { label: "Register for GST", href: "/services/gst-registration" },
      {
        label: "File GST Returns (By Accountant)",
        href: "/services/gst-return-filing",
      },
      {
        label: "File Annual GST Return (GSTR-9)",
        href: "/services/gst-annual-return",
      },
      { label: "GST E-Invoicing Software", href: "/services/gst-e-invoicing" },
      {
        label: "Apply for GST LUT Form (Exports)",
        href: "/services/gst-lut-form",
      },
      { label: "Respond to GST Notice", href: "/services/gst-notice" },
      {
        label: "GST Registration for Foreigners",
        href: "/services/gst-foreigners",
      },
      {
        label: "GST Billing & Filing Software",
        href: "/services/gst-invoicing-software",
      },
      {
        label: "Update GST Registration (Amendment)",
        href: "/services/gst-amendment",
      },
      {
        label: "Revoke Cancelled GST Registration",
        href: "/services/gst-revocation",
      },
      { label: "File Final GST Return (GSTR-10)", href: "/services/gstr-10" },
    ],
  },
  {
    label: "Income Tax",
    href: null,
    isALink: false,
    hasDropdown: true,
    subItems: [
      {
        label: "File Income Tax Online",
        href: "/services/income-tax-e-filing",
      },
      {
        label: "Business Income Tax Filing",
        href: "/services/business-tax-filing",
      },
      {
        label: "File ITR-1 (Salaried Individuals)",
        href: "/services/itr-1-filing",
      },
      {
        label: "File ITR-2 (Capital Gains, Property)",
        href: "/services/itr-2-filing",
      },
      {
        label: "File ITR-3 (Business or Profession)",
        href: "/services/itr-3-filing",
      },
      {
        label: "File ITR-4 (Presumptive Income)",
        href: "/services/itr-4-filing",
      },
      {
        label: "File ITR-5 (Firms, LLPs, AOPs)",
        href: "/services/itr-5-filing",
      },
      { label: "File ITR-6 (Companies)", href: "/services/itr-6-filing" },
      { label: "File ITR-7 (Trusts, NGOs)", href: "/services/itr-7-filing" },
      {
        label: "File Form 15CA/15CB (Foreign Remittance)",
        href: "/services/15ca-15cb-filing",
      },
      {
        label: "Apply for TAN (Tax Deduction Account)",
        href: "/services/tan-registration",
      },
      { label: "File TDS Returns", href: "/services/tds-return-filing" },
      {
        label: "Respond to Income Tax Notice",
        href: "/services/income-tax-notice",
      },
    ],
  },
  {
    label: "MCA",
    href: null,
    isALink: false,
    hasDropdown: true,
    subItems: [
      {
        label: "Annual Compliance for Company",
        href: "/services/company-compliance",
      },
      { label: "Annual Compliance for LLP", href: "/services/llp-compliance" },
      { label: "Annual Compliance for OPC", href: "/services/opc-compliance" },
      { label: "Change Company Name", href: "/services/name-change-company" },
      {
        label: "Change Registered Office Address",
        href: "/services/registered-office-change",
      },
      {
        label: "File DIN eKYC (Director KYC)",
        href: "/services/din-ekyc-filing",
      },
      {
        label: "Reactivate DIN (Director ID)",
        href: "/services/din-reactivation",
      },
      { label: "Add or Change Director", href: "/services/director-change" },
      { label: "Remove a Director", href: "/services/remove-director" },
      {
        label: "Appoint Auditor (ADT-1 Filing)",
        href: "/services/adt-1-filing",
      },
      {
        label: "File DPT-3 (Loans & Deposits)",
        href: "/services/dpt-3-filing",
      },
      {
        label: "File LLP Form 11 (Annual Return)",
        href: "/services/llp-form-11",
      },
      {
        label: "Apply for Dormant Company Status",
        href: "/services/dormant-status",
      },
      {
        label: "Amend MOA (Company Objectives)",
        href: "/services/moa-amendment",
      },
      { label: "Amend AOA (Company Rules)", href: "/services/aoa-amendment" },
      {
        label: "Increase Authorized Capital",
        href: "/services/authorized-capital-increase",
      },
      { label: "Transfer Company Shares", href: "/services/share-transfer" },
      {
        label: "Convert Physical Shares to Demat",
        href: "/services/demat-shares",
      },
      { label: "Close LLP (Winding Up)", href: "/services/winding-up-llp" },
      {
        label: "Close Company (Winding Up)",
        href: "/services/winding-up-company",
      },
      {
        label: "File Commencement Form (INC-20A)",
        href: "/services/commencement-inc-20a",
      },
    ],
  },
  {
    label: "Compliance",
    href: null,
    isALink: false,
    hasDropdown: true,
    subItems: [
      {
        label: "FDI Compliance Filing with RBI",
        href: "/services/fdi-filing-rbi",
      },
      {
        label: "File FLA Return (Foreign Assets)",
        href: "/services/fla-return-filing",
      },
      { label: "Renew FSSAI License", href: "/services/fssai-renewal" },
      { label: "File FSSAI Return", href: "/services/fssai-return-filing" },
      { label: "Create a Business Plan", href: "/services/business-plan" },
      { label: "HR & Payroll Management", href: "/services/hr-payroll" },
      { label: "File PF Returns", href: "/services/pf-return-filing" },
      { label: "File ESI Returns", href: "/services/esi-return-filing" },
      {
        label: "File Professional Tax Return",
        href: "/services/professional-tax-return",
      },
      {
        label: "Partnership Firm Compliance",
        href: "/services/partnership-compliance",
      },
      {
        label: "Proprietorship Compliance",
        href: "/services/proprietorship-compliance",
      },
      { label: "Bookkeeping Services", href: "/services/bookkeeping" },
    ],
  },
  {
    label: "Consultation",
    href: "/consultation",
    isALink: true,
    hasDropdown: false,
  },
  {
    label: "Guides",
    href: "/guides",
    isALink: true,
    hasDropdown: false,
  },
  {
    label: "About Us",
    href: "/about-us",
    isALink: true,
    hasDropdown: false,
  },
];

export const serviceData: Record<string, ServiceData> = {
  proprietorship: {
    title: "Proprietorship Registration",
    description:
      "Start your business journey with a simple proprietorship registration. Perfect for small businesses and individual entrepreneurs.",
    features: [
      "Simple and quick registration process",
      "No minimum capital requirement",
      "Complete business identity",
      "Bank account opening support",
      "Tax compliance assistance",
    ],
    process: [
      "Document verification and preparation",
      "Application submission to authorities",
      "Registration certificate issuance",
      "Post-registration compliance setup",
    ],
    documents: [
      "PAN Card",
      "Aadhaar Card",
      "Address proof",
      "Business address proof",
      "Bank statement",
    ],
    pricing: "₹999",
    duration: "3-5 working days",
  },
  partnership: {
    title: "Partnership Registration",
    description:
      "Register your partnership firm with ease. Ideal for businesses with multiple partners.",
    features: [
      "Legal partnership agreement",
      "Partnership deed drafting",
      "Business bank account setup",
      "Tax registration assistance",
      "Compliance management",
    ],
    process: [
      "Partnership deed preparation",
      "Document verification",
      "Registration application",
      "Certificate issuance",
    ],
    documents: [
      "Partnership deed",
      "PAN cards of all partners",
      "Address proofs",
      "Business address proof",
      "Bank statements",
    ],
    pricing: "₹1,999",
    duration: "5-7 working days",
  },
  "gst-registration": {
    title: "GST Registration",
    description:
      "Get your business GST registered for seamless tax compliance and business growth.",
    features: [
      "Online GST registration",
      "GSTIN certificate",
      "Digital signature setup",
      "Return filing assistance",
      "Compliance monitoring",
    ],
    process: [
      "Document collection and verification",
      "GST portal application",
      "ARN generation",
      "GSTIN certificate issuance",
    ],
    documents: [
      "PAN Card",
      "Aadhaar Card",
      "Business address proof",
      "Bank account details",
      "Business registration certificate",
    ],
    pricing: "₹1,499",
    duration: "7-10 working days",
  },
  "trademark-registration": {
    title: "Trademark Registration",
    description:
      "Protect your brand identity with trademark registration. Secure your business name, logo, and brand.",
    features: [
      "Trademark search and clearance",
      "Application filing",
      "Government fee payment",
      "Response to objections",
      "Certificate issuance",
    ],
    process: [
      "Trademark search",
      "Application preparation",
      "Government filing",
      "Examination process",
      "Publication and opposition",
      "Registration certificate",
    ],
    documents: [
      "Trademark logo/name",
      "Business registration proof",
      "User affidavit (if applicable)",
      "Power of attorney",
      "Address proof",
    ],
    pricing: "₹6,999",
    duration: "18-24 months",
  },
  "income-tax-e-filing": {
    title: "Income Tax E-Filing",
    description:
      "File your income tax returns online with professional assistance and ensure compliance.",
    features: [
      "Online return filing",
      "Document verification",
      "Tax calculation assistance",
      "E-verification support",
      "Compliance monitoring",
    ],
    process: [
      "Document collection",
      "Income calculation",
      "Return preparation",
      "E-filing submission",
      "E-verification",
    ],
    documents: [
      "PAN Card",
      "Aadhaar Card",
      "Form 16/16A",
      "Bank statements",
      "Investment proofs",
    ],
    pricing: "₹999",
    duration: "2-3 working days",
  },
};
