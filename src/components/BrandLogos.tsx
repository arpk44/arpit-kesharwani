const logoUrl = (file: string) => `${import.meta.env.BASE_URL}logos/${file}`;

export function OrgLogo({ id }: { id: string }) {
  switch (id) {
    case 'ibm':
      return (
        <div className="org-logo logo-transparent" aria-label="IBM logo">
          <img src={logoUrl('ibm.png')} alt="IBM" className="org-logo-img img-ibm" />
        </div>
      );

    case 'md-chamber':
      return (
        <div className="org-logo logo-transparent" aria-label="Maryland Chamber of Commerce emblem">
          <img
            src={logoUrl('md-chamber.png')}
            alt="Maryland Chamber of Commerce"
            className="org-logo-img img-md-chamber"
          />
        </div>
      );

    case 'secure-hw-lab':
    case 'sys-sec-lab':
    case 'gt-sga':
    case 'gt-ucc':
      return (
        <div className="org-logo logo-transparent" aria-label="Georgia Tech logo">
          <img src={logoUrl('gt.png')} alt="Georgia Tech" className="org-logo-img img-gt" />
        </div>
      );

    case 'sen-hester':
      return (
        <div className="org-logo logo-md-adaptive" aria-label="State of Maryland logo">
          <img
            src={logoUrl('maryland.png')}
            alt="State of Maryland"
            className="org-logo-img img-maryland"
          />
        </div>
      );

    case 'first-gen-guide':
    default:
      return (
        <div className="org-logo logo-1gg" aria-label="1st Generation Guide emblem">
          <svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
            <path
              d="M7 15.5 18 10l11 5.5L18 21 7 15.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12 18.2V23c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2v-4.8M29 15.5V23"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
  }
}

export function CertLogo({ issuer }: { issuer: string }) {
  switch (issuer) {
    case 'Cisco':
      return (
        <svg viewBox="0 0 64 34" className="cert-svg logo-cisco" aria-label="Cisco logo">
          <g className="cisco-bars">
            <rect x="6" y="11" width="2.8" height="6" rx="1.4" />
            <rect x="12" y="7.5" width="2.8" height="10" rx="1.4" />
            <rect x="18" y="2" width="2.8" height="16.5" rx="1.4" />
            <rect x="24" y="7.5" width="2.8" height="10" rx="1.4" />
            <rect x="30" y="11" width="2.8" height="6" rx="1.4" />
            <rect x="36" y="7.5" width="2.8" height="10" rx="1.4" />
            <rect x="42" y="2" width="2.8" height="16.5" rx="1.4" />
            <rect x="48" y="7.5" width="2.8" height="10" rx="1.4" />
            <rect x="54" y="11" width="2.8" height="6" rx="1.4" />
          </g>
          <text
            x="31.5"
            y="30.5"
            textAnchor="middle"
            className="cisco-word"
            fontFamily="'DM Sans', Arial, sans-serif"
            fontWeight="700"
            fontSize="11.5"
            letterSpacing="1.6"
          >
            CISCO
          </text>
        </svg>
      );

    case 'Goldman Sachs':
      return (
        <img
          src={logoUrl('goldman.png')}
          alt="Goldman Sachs"
          className="cert-img cert-goldman"
        />
      );

    case 'PwC':
      return (
        <svg viewBox="0 0 58 32" className="cert-svg" aria-label="PwC logo">
          <rect x="25" y="4" width="6.5" height="9.5" fill="#FFB600" />
          <rect x="31.5" y="7.5" width="6" height="6" fill="#EB8C00" />
          <rect x="37" y="2" width="5" height="11.5" fill="#D04A02" />
          <rect x="31.5" y="11.5" width="10.5" height="3" fill="#A32020" />
          <text
            x="28"
            y="27.5"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="15"
            fill="currentColor"
          >
            pwc
          </text>
        </svg>
      );

    case 'Vista Equity Partners':
    default:
      return (
        <svg viewBox="0 0 68 30" className="cert-svg logo-vista" aria-label="Vista Equity Partners logo">
          <path d="M10 6h4.4l4.5 11.2L23.4 6h4.4l-6.8 16h-4.2L10 6Z" className="vista-mark" />
          <text
            x="45"
            y="14"
            textAnchor="middle"
            fontFamily="'DM Sans', sans-serif"
            fontWeight="700"
            fontSize="8"
            letterSpacing="1.1"
            className="vista-mark"
          >
            VISTA
          </text>
          <text
            x="45"
            y="21.5"
            textAnchor="middle"
            fontFamily="'DM Sans', sans-serif"
            fontSize="5"
            letterSpacing="0.8"
            fill="currentColor"
            opacity="0.72"
          >
            EQUITY
          </text>
        </svg>
      );
  }
}
