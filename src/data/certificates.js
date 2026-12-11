import udyamPage1 from '../assets/certificates/udyam-page-1.png';
import udyamPage2 from '../assets/certificates/udyam-page-2.png';
import { getCertificateUrl } from '../utils/seoRoutes';

/**
 * Verified company certificates sourced directly from genuine attached documents.
 * Only details explicitly visible on the supplied certificate are included.
 */
export const CERTIFICATES_LIST = [
  {
    slug: 'udyam-registration-certificate',
    title: 'Udyam Registration Certificate',
    documentType: 'Government of India MSME Registration',
    issuingOrganization:
      'Ministry of Micro, Small and Medium Enterprises (MSME), Government of India',
    registrationNumber: 'UDYAM-MH-19-0212384',
    enterpriseName: 'ROYAL STEEL',
    enterpriseType: 'Micro (Classification Year 2024-25)',
    majorActivity: 'Trading (NIC 4663 / 46632 — Wholesale of construction materials & supplies)',
    registrationDate: '02/05/2023',
    incorporationDate: '25/04/2023',
    districtCentre: 'Mumbai City / MSME-DFO Mumbai (Maharashtra)',
    fileUrl: '/assets/certificates/udyam-registration-certificate.pdf',
    fileName: 'Royal-Steel-Udyam-Registration-Certificate.pdf',
    fileType: 'pdf',
    previewPages: [
      { label: 'Page 1', src: udyamPage1, alt: 'Royal Steel Udyam Registration Certificate Page 1' },
      { label: 'Page 2', src: udyamPage2, alt: 'Royal Steel Udyam Registration Certificate Page 2' },
    ],
    href: getCertificateUrl('udyam-registration-certificate'),
    seoTitle: 'Udyam Registration Certificate (UDYAM-MH-19-0212384) | Royal Steel',
    seoDescription:
      'View Royal Steel official Government of India MSME Udyam Registration Certificate (UDYAM-MH-19-0212384) issued for Royal Steel, Mumbai.',
  },
];

export const CERTIFICATES_MAP = Object.fromEntries(
  CERTIFICATES_LIST.map((cert) => [cert.slug, cert])
);

export function getCertificateBySlug(slug) {
  return CERTIFICATES_MAP[slug] || CERTIFICATES_LIST[0];
}
