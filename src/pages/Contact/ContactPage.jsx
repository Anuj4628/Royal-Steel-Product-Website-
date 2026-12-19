import { useRef, useState } from 'react';
import contactSupportRepImg from '../../assets/images/contact-support-rep.webp';
import CTASection from '../../components/sections/CTASection';
import { COMPANY_INFO } from '../../data/company';
import { PRODUCT_DROPDOWN_COLUMNS } from '../../data/navigation';
import { navigateTo } from '../../utils/router';

const PRODUCT_OPTIONS = PRODUCT_DROPDOWN_COLUMNS.flat().map((item) => item.label);

const INQUIRY_TYPES = [
  'Product Availability',
  'Request a Quote',
  'Technical Specifications',
  'Material Grades & Documentation',
  'Other',
];

const SUPPORT_CARDS = [
  {
    code: '01',
    inquiryType: 'Product Availability',
    title: 'Product Availability',
    description:
      'Check ready stock availability across pipes, tubes, flanges, fasteners, forged & butt weld fittings, sheets, plates, and bars.',
    actionLabel: 'Check Stock Availability',
  },
  {
    code: '02',
    inquiryType: 'Request a Quote',
    title: 'Request a Quote',
    description:
      'Share your required sizes, schedules, pressure classes, and quantities to receive a tailored commercial quotation.',
    actionLabel: 'Request Quotation',
  },
  {
    code: '03',
    inquiryType: 'Technical Specifications',
    title: 'Technical Specifications',
    description:
      'Clarify ASTM, ASME, DIN, or EN dimensional and maal standards suited for your project or piping system.',
    actionLabel: 'Ask Technical Team',
  },
  {
    code: '04',
    inquiryType: 'Material Grades & Documentation',
    title: 'Material Grades & Documentation',
    description:
      'Inquire about stainless, carbon, alloy, duplex, and nickel alloy grades along with order-specific MTC or inspection records.',
    actionLabel: 'Inquire on Grades & Docs',
  },
];

const MAIN_OFFICE_EMBED_URL =
  'https://maps.google.com/maps?q=Royal+Steel,+Office+No.+1,+1st+Floor,+Plot+No.+2,+Jalaram+Niwas,+Bhandari+Street,+1st+Kumbharwada,+Durgadevi+Udyan,+Mumbai+400004&t=&z=16&ie=UTF8&iwloc=&output=embed';

const INITIAL_FORM = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  product: '',
  materialGrade: '',
  inquiryType: 'Request a Quote',
  message: '',
};

function buildInquirySummaryText(values) {
  const lines = [
    `Hello ${COMPANY_INFO.name},`,
    '',
    'I would like to submit an inquiry with the following details:',
    `Full Name: ${values.fullName.trim()}`,
  ];
  if (values.companyName.trim()) {
    lines.push(`Company Name: ${values.companyName.trim()}`);
  }
  lines.push(`Business Email: ${values.email.trim()}`);
  lines.push(`Phone / WhatsApp: ${values.phone.trim()}`);
  if (values.inquiryType) {
    lines.push(`Inquiry Type: ${values.inquiryType}`);
  }
  if (values.product) {
    lines.push(`Product of Interest: ${values.product}`);
  }
  if (values.materialGrade.trim()) {
    lines.push(`Material / Grade: ${values.materialGrade.trim()}`);
  }
  lines.push('', 'Requirements / Message:', values.message.trim());
  return lines.join('\n');
}

export default function ContactPage() {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedValues, setSubmittedValues] = useState(null);
  const formSectionRef = useRef(null);
  const fullNameInputRef = useRef(null);

  const handleNav = (event, path) => {
    event.preventDefault();
    navigateTo(path);
  };

  const scrollToForm = (preselectedType) => {
    if (preselectedType) {
      setSubmittedValues(null);
      setFormValues((prev) => ({ ...prev, inquiryType: preselectedType }));
    }
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      fullNameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formValues.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailTrimmed = formValues.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please enter your business email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formValues.phone.trim()) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    }
    if (!formValues.message.trim()) {
      nextErrors.message = 'Please describe your product or quotation requirements.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedValues(null);
      return;
    }
    setErrors({});
    setSubmittedValues({ ...formValues });
  };

  const summaryText = submittedValues ? buildInquirySummaryText(submittedValues) : '';
  const whatsappUrl = submittedValues
    ? `${COMPANY_INFO.whatsapp.href}?text=${encodeURIComponent(summaryText)}`
    : COMPANY_INFO.whatsapp.href;
  const emailSubject = submittedValues
    ? `${submittedValues.inquiryType || 'Business Inquiry'}${submittedValues.product ? ` – ${submittedValues.product}` : ''
    } | ${submittedValues.fullName.trim()}`
    : 'Business Inquiry – Royal Steel';
  const gmailComposeUrl = submittedValues
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        COMPANY_INFO.emails[0].label
      )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(summaryText)}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        COMPANY_INFO.emails[0].label
      )}`;

  return (
    <main id="contact-page" className="w-full bg-white">
      {/* SECTION 1: PREMIUM EDITORIAL CONTACT HERO */}
      <section className="w-full bg-[#F7F8FA] border-b border-[#E5E8EC] py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 font-body text-[13px] font-medium text-[#555E68]">
              <li>
                <a
                  href="/"
                  onClick={(event) => handleNav(event, '/')}
                  className="transition-colors duration-150 hover:text-[#E31837] focus-visible:outline-none focus-visible:underline"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="text-[#9AA3AE]">
                /
              </li>
              <li aria-current="page" className="font-semibold text-[#E31837]">
                Contact Us
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Editorial Heading & Primary CTAs */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="h-[3px] w-8 bg-[#E31837] shrink-0" />
                <span className="font-nav text-[12px] sm:text-[12.5px] font-bold tracking-[0.16em] uppercase text-[#4A525D]">
                  DIRECT BUSINESS &amp; TECHNICAL SUPPORT
                </span>
              </div>

              <h1 className="font-display font-extrabold text-[36px] sm:text-[46px] lg:text-[54px] leading-[0.98] tracking-[0.005em] uppercase text-royal-black">
                Let&apos;s Discuss Your{' '}
                <span className="text-[#E31837]">Requirements</span>
              </h1>

              <p className="mt-4 font-body text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#454D57] max-w-xl">
                Connect with the Royal Steel team in Mumbai for product inquiries, technical
                specifications, material grades, and commercial quotations across our ferrous and
                non-ferrous metal range.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToForm('Request a Quote')}
                  className="inline-flex items-center gap-2.5 rounded-[4px] bg-[#E31837] px-6 py-3.5 font-nav text-[13.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#B90B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
                >
                  <span>Send an Inquiry</span>
                  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                    <path
                      d="M3 8H13M13 8L9 4M13 8L9 12"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <a
                  href="#contact-details"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById('contact-details')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#23292F] bg-white px-5 py-3.5 font-nav text-[13.5px] font-semibold uppercase tracking-[0.06em] text-royal-black transition-colors duration-200 hover:bg-[#181C21] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181C21] focus-visible:ring-offset-2"
                >
                  <span>Contact Our Team</span>
                </a>

                <a
                  href={COMPANY_INFO.catalogue.href}
                  download={COMPANY_INFO.catalogue.fileName}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#E31837]/35 bg-[#FFF5F6] px-5 py-3.5 font-nav text-[13.5px] font-semibold uppercase tracking-[0.06em] text-[#E31837] transition-colors duration-200 hover:bg-[#E31837] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
                >
                  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0">
                    <path
                      d="M8 2.5V10.5M8 10.5L5 7.5M8 10.5L11 7.5M3 13H13"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{COMPANY_INFO.catalogue.label}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Photorealistic Business Support Representative */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[8px] border border-[#DCE1E7] bg-white shadow-[0_22px_48px_-18px_rgba(17,17,17,0.16)]">
                <span
                  aria-hidden="true"
                  className="block h-[4px] w-full bg-[#E31837]"
                />
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECEFF3]">
                  <img
                    src={contactSupportRepImg}
                    alt="Royal Steel customer and business support representative assisting industrial buyers"
                    width={1152}
                    height={864}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="px-5 py-3.5 bg-white border-t border-[#EAEEF2] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-nav text-[12px] font-bold uppercase tracking-[0.1em] text-royal-black">
                      ROYAL STEEL CUSTOMER DESK
                    </p>
                    <p className="font-body text-[12.5px] text-[#555E68]">
                      Contact Person: {COMPANY_INFO.contactPerson} · {COMPANY_INFO.phones[0].label}
                    </p>
                  </div>
                  <a
                    href={COMPANY_INFO.phones[0].href}
                    className="font-nav text-[12px] font-semibold uppercase tracking-[0.06em] text-[#E31837] hover:underline"
                  >
                    Call Direct →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CONTACT DETAILS CARDS (CENTERED 3x2 GRID ON ROYAL RED) */}
      <section
        id="contact-details"
        aria-labelledby="contact-details-heading"
        className="w-full bg-[#E31837] py-14 sm:py-16 lg:py-20 border-b border-[#B90B21]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="font-nav text-[11.5px] font-bold uppercase tracking-[0.18em] text-white/85">
              DIRECT CHANNELS &amp; OFFICES
            </p>
            <h2
              id="contact-details-heading"
              className="mt-2 font-display text-[32px] sm:text-[40px] lg:text-[44px] font-extrabold uppercase tracking-[0.01em] text-white"
            >
              Connect With Our Team
            </h2>
            <p className="mt-2.5 font-body text-[15px] sm:text-[15.5px] text-white/90">
              Get in touch with Royal Steel for product inquiries, quotations, branch details, or
              download our company catalogue.
            </p>
          </div>

          {/* 3-Column Centered Card Grid matching Royal Steel Red & White Branding */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. Call Us */}
            <article className="group flex flex-col items-center text-center rounded-[10px] border border-[#E5E8EC] border-b-[3px] bg-white px-6 py-8 shadow-[0_8px_24px_-12px_rgba(17,17,17,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E31837] hover:shadow-[0_18px_36px_-14px_rgba(227,24,55,0.18)]">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E31837] text-white shadow-[0_10px_20px_-8px_rgba(227,24,55,0.55)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path
                    d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-5 font-body text-[19px] font-bold text-[#111111]">
                Call Us
              </h3>
              <p className="mt-1.5 font-body text-[15px] font-semibold text-[#23292F]">
                {COMPANY_INFO.contactPerson} · Primary Contact
              </p>
              <a
                href={COMPANY_INFO.phones[0].href}
                className="mt-2.5 font-body text-[16px] font-bold text-[#E31837] transition-colors hover:text-[#111111] break-words"
              >
                {COMPANY_INFO.phones[0].label}
              </a>
            </article>

            {/* 2. Email Us */}
            <article className="group flex flex-col items-center text-center rounded-[10px] border border-[#E5E8EC] border-b-[3px] bg-white px-6 py-8 shadow-[0_8px_24px_-12px_rgba(17,17,17,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E31837] hover:shadow-[0_18px_36px_-14px_rgba(227,24,55,0.18)]">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E31837] text-white shadow-[0_10px_20px_-8px_rgba(227,24,55,0.55)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.9"
                  />
                  <path
                    d="M3 7l9 6 9-6"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-5 font-body text-[19px] font-bold text-[#111111]">
                Email Us
              </h3>
              <p className="mt-1.5 font-body text-[15px] font-semibold text-[#23292F]">
                Quotations &amp; Business RFQs
              </p>
              <a
                href={COMPANY_INFO.emails[0].href}
                className="mt-2.5 font-body text-[15.5px] font-bold text-[#E31837] transition-colors hover:text-[#111111] break-all"
              >
                {COMPANY_INFO.emails[0].label}
              </a>
            </article>

            {/* 3. WhatsApp */}
            <article className="group flex flex-col items-center text-center rounded-[10px] border border-[#E5E8EC] border-b-[3px] bg-white px-6 py-8 shadow-[0_8px_24px_-12px_rgba(17,17,17,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E31837] hover:shadow-[0_18px_36px_-14px_rgba(227,24,55,0.18)]">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E31837] text-white shadow-[0_10px_20px_-8px_rgba(227,24,55,0.55)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path
                    d="M21 11.5a8.5 8.5 0 01-12.5 7.5L4 20l1.1-4.3A8.5 8.5 0 1121 11.5z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-5 font-body text-[19px] font-bold text-[#111111]">
                WhatsApp Support
              </h3>
              <p className="mt-1.5 font-body text-[15px] font-semibold text-[#23292F]">
                Direct Stock &amp; Grade Chat
              </p>
              <a
                href={COMPANY_INFO.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 font-body text-[16px] font-bold text-[#E31837] transition-colors hover:text-[#111111] break-words"
              >
                {COMPANY_INFO.whatsapp.label}
              </a>
            </article>

            {/* 4. Main Office Address */}
            <article className="group flex flex-col items-center text-center rounded-[10px] border border-[#E5E8EC] border-b-[3px] bg-white px-6 py-8 shadow-[0_8px_24px_-12px_rgba(17,17,17,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E31837] hover:shadow-[0_18px_36px_-14px_rgba(227,24,55,0.18)]">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E31837] text-white shadow-[0_10px_20px_-8px_rgba(227,24,55,0.55)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path
                    d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.9" />
                </svg>
              </span>
              <h3 className="mt-5 font-body text-[19px] font-bold text-[#111111]">
                Main Office — Mumbai
              </h3>
              <p className="mt-2 font-body text-[14px] font-medium leading-[1.65] text-[#23292F] break-words">
                {COMPANY_INFO.address.full}
              </p>
              <a
                href={COMPANY_INFO.address.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 font-nav text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#E31837] hover:underline"
              >
                Open in Google Maps →
              </a>
            </article>

            {/* 5. Branch Office */}
            <article className="group flex flex-col items-center text-center rounded-[10px] border border-[#E5E8EC] border-b-[3px] bg-white px-6 py-8 shadow-[0_8px_24px_-12px_rgba(17,17,17,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E31837] hover:shadow-[0_18px_36px_-14px_rgba(227,24,55,0.18)]">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E31837] text-white shadow-[0_10px_20px_-8px_rgba(227,24,55,0.55)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path
                    d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-5 font-body text-[19px] font-bold text-[#111111]">
                Branch Office
              </h3>
              <p className="mt-1.5 font-body text-[15px] font-bold text-[#E31837]">
                {COMPANY_INFO.branch.name}
              </p>
              <p className="mt-1.5 font-body text-[14px] font-medium leading-[1.65] text-[#23292F] break-words">
                {COMPANY_INFO.branch.address}
              </p>
            </article>

            {/* 6. Product Catalogue PDF */}
            <article className="group flex flex-col items-center text-center rounded-[10px] border border-[#E5E8EC] border-b-[3px] bg-white px-6 py-8 shadow-[0_8px_24px_-12px_rgba(17,17,17,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E31837] hover:shadow-[0_18px_36px_-14px_rgba(227,24,55,0.18)]">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E31837] text-white shadow-[0_10px_20px_-8px_rgba(227,24,55,0.55)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path
                    d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 3v5h5M12 11v6m0 0l-2.5-2.5M12 17l2.5-2.5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-5 font-body text-[19px] font-bold text-[#111111]">
                Product Catalogue
              </h3>
              <p className="mt-1.5 font-body text-[15px] font-semibold text-[#23292F]">
                Royal Steel Company Brochure (PDF)
              </p>
              <a
                href={COMPANY_INFO.catalogue.href}
                download={COMPANY_INFO.catalogue.fileName}
                className="mt-3 inline-flex items-center gap-1.5 rounded-[4px] bg-[#E31837] px-4 py-2 font-nav text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B90B21]"
              >
                <span>{COMPANY_INFO.catalogue.label}</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: MAIN OFFICE GOOGLE MAP (LEFT) + INQUIRY FORM (RIGHT) */}
      <section
        id="contact-inquiry-form"
        ref={formSectionRef}
        aria-labelledby="map-form-heading"
        className="w-full bg-[#F7F8FA] py-12 sm:py-14 lg:py-16 border-b border-[#E6EAEF]"
      >
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-8 border-b border-[#DCE1E7]">
            <p className="font-nav text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#E31837]">
              LOCATION &amp; BUSINESS INQUIRY
            </p>
            <h2
              id="map-form-heading"
              className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-royal-black"
            >
              Visit Our Mumbai Office or Send an Inquiry
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* LEFT SIDE: Main Office Google Map Only */}
            <div className="lg:col-span-6 flex flex-col rounded-[6px] border border-[#DCE1E7] bg-white overflow-hidden shadow-[0_14px_30px_-16px_rgba(17,17,17,0.12)]">
              <div className="px-5 py-4 border-b border-[#EAEEF2] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-[20px] font-bold uppercase text-royal-black">
                    Royal Steel — Main Office Location
                  </h3>
                  <p className="mt-0.5 font-body text-[13px] text-[#555E68]">
                    1st Kumbharwada, Durgadevi Udyan, Mumbai – 400004
                  </p>
                </div>
                <a
                  href={COMPANY_INFO.address.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#E31837] px-3.5 py-2 font-nav text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B90B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
                >
                  Open in Google Maps →
                </a>
              </div>

              <div className="relative flex-1 min-h-[360px] sm:min-h-[440px] w-full bg-[#ECEFF3]">
                <iframe
                  title="Royal Steel Main Office Google Map — Mumbai"
                  src={MAIN_OFFICE_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[360px] sm:min-h-[440px] border-0"
                  allowFullScreen
                />
              </div>

              <div className="px-5 py-3.5 bg-[#FAFBFC] border-t border-[#EAEEF2] font-body text-[13px] text-[#454D57]">
                <strong className="font-semibold text-royal-black">Main Office:</strong>{' '}
                {COMPANY_INFO.address.full}
              </div>
            </div>

            {/* RIGHT SIDE: Simple Accessible Inquiry Form + WhatsApp/Email Confirmation */}
            <div className="lg:col-span-6 rounded-[6px] border border-[#DCE1E7] border-t-[4px] border-t-[#E31837] bg-white p-6 sm:p-8 shadow-[0_14px_30px_-16px_rgba(17,17,17,0.12)]">
              <h3 className="font-display text-[24px] font-bold uppercase text-royal-black">
                Product &amp; Quotation Inquiry
              </h3>
              <p className="mt-1.5 font-body text-[14px] text-[#525A65]">
                Complete the form below to prepare your inquiry for WhatsApp or Email.
              </p>

              {submittedValues ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-[6px] border border-[#DCE1E7] bg-[#F7F8FA] p-5 sm:p-6 space-y-5"
                >
                  <div>
                    <span className="inline-block rounded-[4px] bg-[#E31837]/10 px-2.5 py-1 font-nav text-[11px] font-bold uppercase tracking-[0.12em] text-[#E31837]">
                      INQUIRY READY TO SEND
                    </span>
                    <h4 className="mt-2 font-display text-[22px] font-bold uppercase text-royal-black">
                      Your inquiry is ready. Choose how you would like to contact ROYAL STEEL.
                    </h4>
                    <p className="mt-1.5 font-body text-[13.5px] leading-[1.6] text-[#4A525D]">
                      Selecting an option below opens WhatsApp or your configured email application
                      with your inquiry details pre-filled—press Send in that app to complete your
                      message.
                    </p>
                  </div>

                  <div className="rounded-[4px] border border-[#E2E6EA] bg-white p-4 font-body text-[13px] text-[#343A40] space-y-1">
                    <p>
                      <strong>Name:</strong> {submittedValues.fullName}
                    </p>
                    {submittedValues.companyName && (
                      <p>
                        <strong>Company:</strong> {submittedValues.companyName}
                      </p>
                    )}
                    <p>
                      <strong>Email:</strong> {submittedValues.email}
                    </p>
                    <p>
                      <strong>Phone:</strong> {submittedValues.phone}
                    </p>
                    {submittedValues.product && (
                      <p>
                        <strong>Product:</strong> {submittedValues.product}
                      </p>
                    )}
                    {submittedValues.materialGrade && (
                      <p>
                        <strong>Material / Grade:</strong> {submittedValues.materialGrade}
                      </p>
                    )}
                    <p>
                      <strong>Inquiry Type:</strong> {submittedValues.inquiryType}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#1D9E49] px-5 py-3 font-nav text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#17833C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D9E49] focus-visible:ring-offset-2"
                    >
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#E31837] px-5 py-3 font-nav text-[13px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B90B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
                    >
                      <span>Send via Email / Gmail</span>
                    </a>
                  </div>

                  <div className="pt-2 border-t border-[#E2E6EA] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedValues(null)}
                      className="font-nav text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#454D57] hover:text-[#E31837] underline"
                    >
                      ← Edit Inquiry Details
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFormValues(INITIAL_FORM);
                        setSubmittedValues(null);
                      }}
                      className="font-nav text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#555E68] hover:text-royal-black"
                    >
                      Start New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block font-nav text-[12px] font-bold uppercase tracking-[0.06em] text-royal-black mb-1.5"
                      >
                        Full Name <span className="text-[#E31837]">*</span>
                      </label>
                      <input
                        ref={fullNameInputRef}
                        id="contact-full-name"
                        type="text"
                        required
                        value={formValues.fullName}
                        onChange={handleFieldChange('fullName')}
                        placeholder="e.g. Rajesh Sharma"
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full rounded-[4px] border border-[#CFD5DC] bg-white px-3.5 py-2.5 font-body text-[14.5px] text-royal-black placeholder:text-[#8A939E] focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1 font-body text-[12.5px] font-medium text-[#E31837]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block font-nav text-[12px] font-bold uppercase tracking-[0.06em] text-royal-black mb-1.5"
                      >
                        Company Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formValues.companyName}
                        onChange={handleFieldChange('companyName')}
                        placeholder="Optional"
                        className="w-full rounded-[4px] border border-[#CFD5DC] bg-white px-3.5 py-2.5 font-body text-[14.5px] text-royal-black placeholder:text-[#8A939E] focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-nav text-[12px] font-bold uppercase tracking-[0.06em] text-royal-black mb-1.5"
                      >
                        Business Email <span className="text-[#E31837]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formValues.email}
                        onChange={handleFieldChange('email')}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full rounded-[4px] border border-[#CFD5DC] bg-white px-3.5 py-2.5 font-body text-[14.5px] text-royal-black placeholder:text-[#8A939E] focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20"
                      />
                      {errors.email && (
                        <p className="mt-1 font-body text-[12.5px] font-medium text-[#E31837]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-nav text-[12px] font-bold uppercase tracking-[0.06em] text-royal-black mb-1.5"
                      >
                        Phone / WhatsApp Number <span className="text-[#E31837]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formValues.phone}
                        onChange={handleFieldChange('phone')}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full rounded-[4px] border border-[#CFD5DC] bg-white px-3.5 py-2.5 font-body text-[14.5px] text-royal-black placeholder:text-[#8A939E] focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 font-body text-[12.5px] font-medium text-[#E31837]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-product"
                        className="block font-nav text-[12px] font-bold uppercase tracking-[0.06em] text-royal-black mb-1.5"
                      >
                        Product of Interest
                      </label>
                      <select
                        id="contact-product"
                        value={formValues.product}
                        onChange={handleFieldChange('product')}
                        className="w-full rounded-[4px] border border-[#CFD5DC] bg-white px-3.5 py-2.5 font-body text-[14.5px] text-royal-black focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20"
                      >
                        <option value="">Select a product category</option>
                        {PRODUCT_OPTIONS.map((prod) => (
                          <option key={prod} value={prod}>
                            {prod}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-inquiry-type"
                        className="block font-nav text-[12px] font-bold uppercase tracking-[0.06em] text-royal-black mb-1.5"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="contact-inquiry-type"
                        value={formValues.inquiryType}
                        onChange={handleFieldChange('inquiryType')}
                        className="w-full rounded-[4px] border border-[#CFD5DC] bg-white px-3.5 py-2.5 font-body text-[14.5px] text-royal-black focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20"
                      >
                        {INQUIRY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-material-grade"
                      className="block font-nav text-[12px] font-bold uppercase tracking-[0.06em] text-royal-black mb-1.5"
                    >
                      Material / Grade
                    </label>
                    <input
                      id="contact-material-grade"
                      type="text"
                      value={formValues.materialGrade}
                      onChange={handleFieldChange('materialGrade')}
                      placeholder="e.g. SS 316L, ASTM A105, Duplex 2205, Inconel 625 (Optional)"
                      className="w-full rounded-[4px] border border-[#CFD5DC] bg-white px-3.5 py-2.5 font-body text-[14.5px] text-royal-black placeholder:text-[#8A939E] focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-nav text-[12px] font-bold uppercase tracking-[0.06em] text-royal-black mb-1.5"
                    >
                      Message / Requirements <span className="text-[#E31837]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formValues.message}
                      onChange={handleFieldChange('message')}
                      placeholder="Specify sizes, schedule/thickness, pressure rating, quantity, or delivery location..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full rounded-[4px] border border-[#CFD5DC] bg-white px-3.5 py-2.5 font-body text-[14.5px] text-royal-black placeholder:text-[#8A939E] focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20"
                    />
                    {errors.message && (
                      <p className="mt-1 font-body text-[12.5px] font-medium text-[#E31837]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#E31837] px-6 py-3.5 font-nav text-[14px] font-semibold uppercase tracking-[0.07em] text-white transition-colors duration-200 hover:bg-[#B90B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
                  >
                    <span>Continue to Send Inquiry</span>
                    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                      <path
                        d="M3 8H13M13 8L9 4M13 8L9 12"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ADDITIONAL CONTACT SUPPORT — HOW CAN WE HELP? */}
      <section
        aria-labelledby="how-can-we-help-heading"
        className="w-full bg-white py-12 sm:py-14 lg:py-16 border-b border-[#E6EAEF]"
      >
        <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8">
          <div className="pb-3.5 mb-8 border-b border-[#EAEEF2] flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-nav text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#E31837]">
                INQUIRY GUIDANCE
              </p>
              <h2
                id="how-can-we-help-heading"
                className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-royal-black"
              >
                How Can We Help?
              </h2>
            </div>
            <span className="font-body text-[13.5px] font-medium text-[#5A636E]">
              Select a topic below to prefill your inquiry
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPORT_CARDS.map((card) => (
              <article
                key={card.code}
                className="group flex flex-col rounded-[6px] border border-[#DFE3E8] bg-[#FAFBFC] p-6 transition-all duration-200 hover:border-[#E31837]/50 hover:bg-white hover:shadow-[0_14px_28px_-14px_rgba(17,17,17,0.12)]"
              >
                <span className="font-nav text-[12px] font-bold tracking-[0.14em] text-[#E31837]">
                  {card.code}
                </span>
                <h3 className="mt-2 font-display text-[21px] font-bold uppercase leading-[1.15] text-royal-black">
                  {card.title}
                </h3>
                <p className="mt-2.5 flex-1 font-body text-[14px] leading-[1.64] text-[#4A525D]">
                  {card.description}
                </p>
                <div className="mt-5 pt-4 border-t border-[#EAEEF2]">
                  <button
                    type="button"
                    onClick={() => scrollToForm(card.inquiryType)}
                    className="inline-flex items-center gap-1.5 font-nav text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#E31837] hover:underline focus-visible:outline-none focus-visible:underline"
                  >
                    <span>{card.actionLabel} →</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: SHARED GLOBAL CTA SECTION */}
      <CTASection />
    </main>
  );
}
