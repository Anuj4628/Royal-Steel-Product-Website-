import { useEffect, useState } from 'react';
import { COMPANY_INFO } from '../../data/company';

/**
 * Product-specific Inquiry / Request a Quote section.
 * Prefills current product + material and stays synced with any selected Grade or Product Type.
 * Note: Frontend RFQ builder preparing formatted mailto/WhatsApp dispatch without inventing backend submission.
 */
export default function ProductInquirySection({
  heading,
  selectedGrade,
  selectedType,
  sectionTitle = 'Interested in This Product?',
  astmSpec = '',
}) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    productMaterial: heading,
    grade: selectedGrade || '',
    sizeDimensions: '',
    quantity: '',
    message: '',
  });
  const [preparedInquiry, setPreparedInquiry] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Keep prefilled fields updated when navigating across materials/products
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      productMaterial: heading,
      grade: selectedGrade || prev.grade,
      message:
        astmSpec && !selectedGrade
          ? prev.message
          : prev.message,
    }));
    setPreparedInquiry(null);
    setErrorMsg('');
  }, [heading, astmSpec]);

  useEffect(() => {
    if (selectedGrade) {
      setFormData((prev) => ({ ...prev, grade: selectedGrade }));
    }
  }, [selectedGrade]);

  useEffect(() => {
    if (selectedType) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message?.includes(selectedType)
          ? prev.message
          : `Interested in ${selectedType}${prev.message ? `. ${prev.message}` : '.'}`,
      }));
    }
  }, [selectedType]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in your name, business email, and inquiry message.');
      return;
    }

    const lines = [
      `Royal Steel Inquiry — ${formData.productMaterial}`,
      `Name: ${formData.name.trim()}`,
      formData.company.trim() ? `Company: ${formData.company.trim()}` : null,
      `Email: ${formData.email.trim()}`,
      formData.phone.trim() ? `Phone: ${formData.phone.trim()}` : null,
      `Product & Material: ${formData.productMaterial}`,
      formData.grade.trim() ? `Required Grade: ${formData.grade.trim()}` : null,
      formData.sizeDimensions.trim() ? `Size / Dimensions: ${formData.sizeDimensions.trim()}` : null,
      formData.quantity.trim() ? `Quantity: ${formData.quantity.trim()}` : null,
      `Requirements: ${formData.message.trim()}`,
    ].filter(Boolean);

    const summaryText = lines.join('\n');
    const mailtoUrl = `mailto:${COMPANY_INFO.emails[0].label}?subject=${encodeURIComponent(
      `RFQ: ${formData.productMaterial}`
    )}&body=${encodeURIComponent(summaryText)}`;
    const whatsappUrl = `${COMPANY_INFO.whatsapp.href}?text=${encodeURIComponent(summaryText)}`;

    setPreparedInquiry({ summaryText, mailtoUrl, whatsappUrl });
  };

  const inputClasses =
    'w-full rounded-[4px] border border-[#D4DAE1] bg-white px-3.5 py-2.5 font-body text-[14px] text-royal-black placeholder:text-[#8A94A0] transition-colors duration-150 focus:border-[#E31837] focus:outline-none focus:ring-2 focus:ring-[#E31837]/20';
  const labelClasses =
    'block font-nav text-[12px] font-semibold uppercase tracking-[0.06em] text-[#374049] mb-1.5';

  return (
    <section
      id="product-inquiry"
      aria-labelledby="product-inquiry-heading"
      className="mt-10 rounded-[6px] border border-[#DFE3E8] border-t-[4px] border-t-[#E31837] bg-[#F7F8FA] p-5 sm:p-7"
    >
      <div className="mb-6 pb-4 border-b border-[#E3E7EC]">
        <div className="flex items-center gap-2.5 mb-2">
          <span aria-hidden="true" className="h-[3px] w-6 bg-[#E31837] shrink-0" />
          <span className="font-body text-[11.5px] font-bold uppercase tracking-[0.15em] text-[#4A525D]">
            REQUEST A QUOTE
          </span>
        </div>
        <h2
          id="product-inquiry-heading"
          className="font-display font-extrabold text-[28px] sm:text-[32px] leading-tight uppercase text-royal-black"
        >
          {sectionTitle}
        </h2>
        <p className="mt-1.5 font-body text-[14.5px] leading-[1.6] text-[#4A525D]">
          Request pricing, technical details, or availability for{' '}
          <span className="font-semibold text-royal-black">{heading}</span>
          {astmSpec ? ` (${astmSpec})` : ''}.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="rfq-name" className={labelClasses}>
              Name <span className="text-[#E31837]">*</span>
            </label>
            <input
              id="rfq-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="rfq-company" className={labelClasses}>
              Company Name
            </label>
            <input
              id="rfq-company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company or engineering firm"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="rfq-email" className={labelClasses}>
              Business Email <span className="text-[#E31837]">*</span>
            </label>
            <input
              id="rfq-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="name@company.com"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="rfq-phone" className={labelClasses}>
              Phone Number
            </label>
            <input
              id="rfq-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 ..."
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="rfq-product-material" className={labelClasses}>
              Product &amp; Material
            </label>
            <input
              id="rfq-product-material"
              name="productMaterial"
              type="text"
              value={formData.productMaterial}
              onChange={handleChange}
              className={`${inputClasses} bg-[#EFF2F6] font-semibold`}
            />
          </div>

          <div>
            <label htmlFor="rfq-grade" className={labelClasses}>
              Required Grade
            </label>
            <input
              id="rfq-grade"
              name="grade"
              type="text"
              value={formData.grade}
              onChange={handleChange}
              placeholder="Click a grade above or specify grade"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="rfq-size" className={labelClasses}>
              Size / Dimensions
            </label>
            <input
              id="rfq-size"
              name="sizeDimensions"
              type="text"
              value={formData.sizeDimensions}
              onChange={handleChange}
              placeholder="e.g. NPS 2, Class 300, SCH 40S"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="rfq-quantity" className={labelClasses}>
              Quantity
            </label>
            <input
              id="rfq-quantity"
              name="quantity"
              type="text"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g. 50 pcs / 200 meters"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="rfq-message" className={labelClasses}>
            Message / Technical Requirements <span className="text-[#E31837]">*</span>
          </label>
          <textarea
            id="rfq-message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Share required standard, pressure rating, schedule, testing requirements, or delivery destination..."
            className={inputClasses}
          />
        </div>

        {errorMsg && (
          <p role="alert" className="font-body text-[13.5px] font-semibold text-[#C80D25]">
            {errorMsg}
          </p>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#E31837] px-6 py-3 font-nav text-[14px] font-semibold uppercase tracking-[0.05em] text-white transition-colors duration-200 hover:bg-[#C80D25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837] focus-visible:ring-offset-2"
          >
            <span>Send Inquiry</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <p className="font-body text-[12.5px] text-[#5A636E]">
            Direct desk:{' '}
            <a
              href={COMPANY_INFO.emails[0].href}
              className="font-semibold text-royal-black hover:text-[#E31837]"
            >
              {COMPANY_INFO.emails[0].label}
            </a>{' '}
            ·{' '}
            <a
              href={COMPANY_INFO.phones[0].href}
              className="font-semibold text-royal-black hover:text-[#E31837]"
            >
              {COMPANY_INFO.phones[0].label}
            </a>
          </p>
        </div>
      </form>

      {/* Prepared Inquiry Dispatch Panel (honest frontend flow without fabricated backend submission) */}
      {preparedInquiry && (
        <div
          role="status"
          className="mt-6 rounded-[6px] border border-[#DFE3E8] border-l-[4px] border-l-[#181C21] bg-white p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 className="font-nav text-[14px] font-bold uppercase tracking-[0.05em] text-royal-black">
              Inquiry Summary Prepared
            </h3>
            <button
              type="button"
              onClick={() => setPreparedInquiry(null)}
              className="font-body text-[12.5px] font-semibold text-[#5A636E] hover:text-[#E31837]"
            >
              Edit Details
            </button>
          </div>
          <p className="font-body text-[13.5px] leading-[1.6] text-[#4A525D]">
            Your requirement summary is ready. Choose your preferred channel below to send this
            inquiry directly to Royal Steel ({COMPANY_INFO.contactPerson}):
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={preparedInquiry.mailtoUrl}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#181C21] px-4 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#E31837]"
            >
              <span>Send via Email</span>
            </a>
            <a
              href={preparedInquiry.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#25D366] px-4 py-2.5 font-nav text-[13px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#1EBE5D]"
            >
              <span>Send via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
