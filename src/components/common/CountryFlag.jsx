const FLAG_RENDERERS = {
  AE: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect width="30" height="6.7" fill="#00732F" />
      <rect y="13.3" width="30" height="6.7" fill="#000000" />
      <rect width="8" height="20" fill="#FF0000" />
    </>
  ),
  SA: () => (
    <>
      <rect width="30" height="20" fill="#006C35" />
      <rect x="7" y="7.5" width="16" height="2" rx="1" fill="#FFFFFF" />
      <rect x="8" y="12" width="14" height="1.4" fill="#FFFFFF" />
    </>
  ),
  QA: () => (
    <>
      <rect width="30" height="20" fill="#8D1B3D" />
      <polygon points="0,0 9,0 11,2 9,4 11,6 9,8 11,10 9,12 11,14 9,16 11,18 9,20 0,20" fill="#FFFFFF" />
    </>
  ),
  OM: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect y="6.7" width="30" height="6.6" fill="#DB161B" />
      <rect y="13.3" width="30" height="6.7" fill="#008000" />
      <rect width="8.5" height="20" fill="#DB161B" />
    </>
  ),
  KW: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect width="30" height="6.7" fill="#007A3D" />
      <rect y="13.3" width="30" height="6.7" fill="#CE1126" />
      <polygon points="0,0 8.5,6.7 8.5,13.3 0,20" fill="#000000" />
    </>
  ),
  BH: () => (
    <>
      <rect width="30" height="20" fill="#CE1126" />
      <polygon points="0,0 9,0 11.5,2 9,4 11.5,6 9,8 11.5,10 9,12 11.5,14 9,16 11.5,18 9,20 0,20" fill="#FFFFFF" />
    </>
  ),
  IQ: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect width="30" height="6.7" fill="#CE1126" />
      <rect y="13.3" width="30" height="6.7" fill="#000000" />
      <rect x="9" y="9" width="12" height="2" rx="0.5" fill="#007A3D" />
    </>
  ),
  JO: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect width="30" height="6.7" fill="#000000" />
      <rect y="13.3" width="30" height="6.7" fill="#007A3D" />
      <polygon points="0,0 13,10 0,20" fill="#CE1126" />
      <circle cx="4.5" cy="10" r="1.4" fill="#FFFFFF" />
    </>
  ),
  GB: () => (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="3.6" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.8" />
      <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="5.4" />
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3" />
    </>
  ),
  DE: () => (
    <>
      <rect width="30" height="6.7" fill="#000000" />
      <rect y="6.7" width="30" height="6.6" fill="#DD0000" />
      <rect y="13.3" width="30" height="6.7" fill="#FFCE00" />
    </>
  ),
  IT: () => (
    <>
      <rect width="10" height="20" fill="#009246" />
      <rect x="10" width="10" height="20" fill="#FFFFFF" />
      <rect x="20" width="10" height="20" fill="#CE2B37" />
    </>
  ),
  NL: () => (
    <>
      <rect width="30" height="6.7" fill="#AE1C28" />
      <rect y="6.7" width="30" height="6.6" fill="#FFFFFF" />
      <rect y="13.3" width="30" height="6.7" fill="#21468B" />
    </>
  ),
  FR: () => (
    <>
      <rect width="10" height="20" fill="#0055A4" />
      <rect x="10" width="10" height="20" fill="#FFFFFF" />
      <rect x="20" width="10" height="20" fill="#EF4135" />
    </>
  ),
  ES: () => (
    <>
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
      <rect x="6.5" y="7.5" width="3" height="5" rx="0.5" fill="#AA151B" />
    </>
  ),
  BE: () => (
    <>
      <rect width="10" height="20" fill="#000000" />
      <rect x="10" width="10" height="20" fill="#FAE042" />
      <rect x="20" width="10" height="20" fill="#ED2939" />
    </>
  ),
  NO: () => (
    <>
      <rect width="30" height="20" fill="#BA0C2F" />
      <path d="M10,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="4.4" />
      <path d="M10,0 V20 M0,10 H30" stroke="#00205B" strokeWidth="2.2" />
    </>
  ),
  US: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect y="0" width="30" height="2.8" fill="#B22234" />
      <rect y="5.7" width="30" height="2.8" fill="#B22234" />
      <rect y="11.4" width="30" height="2.8" fill="#B22234" />
      <rect y="17.1" width="30" height="2.9" fill="#B22234" />
      <rect width="13" height="11.4" fill="#3C3B6E" />
      <circle cx="3.5" cy="3.2" r="0.8" fill="#FFFFFF" />
      <circle cx="6.5" cy="3.2" r="0.8" fill="#FFFFFF" />
      <circle cx="9.5" cy="3.2" r="0.8" fill="#FFFFFF" />
      <circle cx="5" cy="5.7" r="0.8" fill="#FFFFFF" />
      <circle cx="8" cy="5.7" r="0.8" fill="#FFFFFF" />
      <circle cx="3.5" cy="8.2" r="0.8" fill="#FFFFFF" />
      <circle cx="6.5" cy="8.2" r="0.8" fill="#FFFFFF" />
      <circle cx="9.5" cy="8.2" r="0.8" fill="#FFFFFF" />
    </>
  ),
  CA: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect width="7.5" height="20" fill="#FF0000" />
      <rect x="22.5" width="7.5" height="20" fill="#FF0000" />
      <polygon points="15,5 16.5,8.5 19.5,8 17.5,11 19,13 15.6,12.5 15.6,15 14.4,15 14.4,12.5 11,13 12.5,11 10.5,8 13.5,8.5" fill="#FF0000" />
    </>
  ),
  MX: () => (
    <>
      <rect width="10" height="20" fill="#006847" />
      <rect x="10" width="10" height="20" fill="#FFFFFF" />
      <rect x="20" width="10" height="20" fill="#CE1126" />
      <circle cx="15" cy="10" r="2.1" fill="#8B5A2B" />
    </>
  ),
  BR: () => (
    <>
      <rect width="30" height="20" fill="#009B3A" />
      <polygon points="15,2.5 26.5,10 15,17.5 3.5,10" fill="#FEDF00" />
      <circle cx="15" cy="10" r="4" fill="#002776" />
    </>
  ),
  SG: () => (
    <>
      <rect width="30" height="10" fill="#EF3340" />
      <rect y="10" width="30" height="10" fill="#FFFFFF" />
      <circle cx="6.5" cy="5" r="3" fill="#FFFFFF" />
      <circle cx="7.7" cy="5" r="2.5" fill="#EF3340" />
    </>
  ),
  MY: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect y="0" width="30" height="2.8" fill="#CC0001" />
      <rect y="5.7" width="30" height="2.8" fill="#CC0001" />
      <rect y="11.4" width="30" height="2.8" fill="#CC0001" />
      <rect y="17.1" width="30" height="2.9" fill="#CC0001" />
      <rect width="14" height="11.4" fill="#010066" />
      <circle cx="6" cy="5.7" r="2.8" fill="#FFCC00" />
      <circle cx="7" cy="5.7" r="2.2" fill="#010066" />
    </>
  ),
  ID: () => (
    <>
      <rect width="30" height="10" fill="#FF0000" />
      <rect y="10" width="30" height="10" fill="#FFFFFF" />
    </>
  ),
  TH: () => (
    <>
      <rect width="30" height="20" fill="#A51931" />
      <rect y="3.3" width="30" height="13.4" fill="#F4F5F8" />
      <rect y="6.7" width="30" height="6.6" fill="#2D2A4A" />
    </>
  ),
  VN: () => (
    <>
      <rect width="30" height="20" fill="#DA251D" />
      <polygon points="15,4.5 16.5,9 21,9 17.3,11.6 18.7,16 15,13.4 11.3,16 12.7,11.6 9,9 13.5,9" fill="#FFFF00" />
    </>
  ),
  KR: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <circle cx="15" cy="10" r="4.4" fill="#CD2E3A" />
      <path d="M10.6,10 A4.4,4.4 0 0 0 19.4,10 A2.2,2.2 0 0 0 15,10 A2.2,2.2 0 0 1 10.6,10 Z" fill="#0047A0" />
    </>
  ),
  AU: () => (
    <>
      <rect width="30" height="20" fill="#00008B" />
      <rect width="13" height="10" fill="#012169" />
      <path d="M0,0 L13,10 M13,0 L0,10" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M6.5,0 V10 M0,5 H13" stroke="#FFFFFF" strokeWidth="2.6" />
      <path d="M6.5,0 V10 M0,5 H13" stroke="#C8102E" strokeWidth="1.4" />
      <circle cx="22" cy="5.5" r="1.1" fill="#FFFFFF" />
      <circle cx="25.5" cy="9" r="1" fill="#FFFFFF" />
      <circle cx="22" cy="14" r="1.2" fill="#FFFFFF" />
      <circle cx="6.5" cy="15" r="1.6" fill="#FFFFFF" />
    </>
  ),
  ZA: () => (
    <>
      <rect width="30" height="10" fill="#E03C31" />
      <rect y="10" width="30" height="10" fill="#001489" />
      <polygon points="0,0 13,10 0,20" fill="#007749" />
      <rect x="10" y="8" width="20" height="4" fill="#007749" />
      <polygon points="0,3 9,10 0,17" fill="#000000" />
    </>
  ),
  NG: () => (
    <>
      <rect width="10" height="20" fill="#008751" />
      <rect x="10" width="10" height="20" fill="#FFFFFF" />
      <rect x="20" width="10" height="20" fill="#008751" />
    </>
  ),
  EG: () => (
    <>
      <rect width="30" height="6.7" fill="#CE1126" />
      <rect y="6.7" width="30" height="6.6" fill="#FFFFFF" />
      <rect y="13.3" width="30" height="6.7" fill="#000000" />
      <rect x="13.5" y="8" width="3" height="4" rx="0.5" fill="#C09300" />
    </>
  ),
  JP: () => (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <circle cx="15" cy="10" r="5.5" fill="#BC002D" />
    </>
  ),
  TR: () => (
    <>
      <rect width="30" height="20" fill="#E30A17" />
      <circle cx="11.5" cy="10" r="4.5" fill="#FFFFFF" />
      <circle cx="12.8" cy="10" r="3.6" fill="#E30A17" />
      <polygon points="18.2,10 20.1,10.6 19,12.2 19,10.2 17.2,11.2" fill="#FFFFFF" />
    </>
  ),
  PL: () => (
    <>
      <rect width="30" height="10" fill="#FFFFFF" />
      <rect y="10" width="30" height="10" fill="#DC143C" />
    </>
  ),
  NZ: () => (
    <>
      <rect width="30" height="20" fill="#00247D" />
      <rect width="13" height="10" fill="#012169" />
      <path d="M0,0 L13,10 M13,0 L0,10" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M6.5,0 V10 M0,5 H13" stroke="#FFFFFF" strokeWidth="2.6" />
      <path d="M6.5,0 V10 M0,5 H13" stroke="#C8102E" strokeWidth="1.4" />
      <circle cx="22.5" cy="4.2" r="1.1" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.4" />
      <circle cx="19.5" cy="8.5" r="1.1" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.4" />
      <circle cx="25.5" cy="7.8" r="1" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.4" />
      <circle cx="22.5" cy="15.2" r="1.2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.4" />
    </>
  ),
  CL: () => (
    <>
      <rect width="30" height="10" fill="#FFFFFF" />
      <rect y="10" width="30" height="10" fill="#D52B1E" />
      <rect width="10.5" height="10" fill="#0039A6" />
      <polygon points="5.25,2.4 6,4.6 8.3,4.6 6.4,5.9 7.1,8.1 5.25,6.8 3.4,8.1 4.1,5.9 2.2,4.6 4.5,4.6" fill="#FFFFFF" />
    </>
  ),
};

export default function CountryFlag({ code, name, className = 'w-full aspect-[3/2] rounded-[4px] overflow-hidden' }) {
  const renderFlag = FLAG_RENDERERS[code];
  return (
    <svg
      viewBox="0 0 30 20"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${name} flag`}
      className={className}
    >
      {renderFlag ? renderFlag() : <rect width="30" height="20" fill="#E5E7EB" />}
    </svg>
  );
}
