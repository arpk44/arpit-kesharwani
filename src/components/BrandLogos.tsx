export function OrgLogo({ id }: { id: string }) {
  switch (id) {
    case 'ibm':
      return (
        <div className="org-logo logo-ibm" aria-label="IBM logo">
          <svg viewBox="0 0 64 26" width="40" height="16" role="img" aria-hidden="true">
            <defs>
              <mask id="ibm-stripes">
                <rect width="64" height="26" fill="black" />
                <rect y="0" width="64" height="2.4" fill="white" />
                <rect y="3.8" width="64" height="2.4" fill="white" />
                <rect y="7.6" width="64" height="2.4" fill="white" />
                <rect y="11.4" width="64" height="2.4" fill="white" />
                <rect y="15.2" width="64" height="2.4" fill="white" />
                <rect y="19" width="64" height="2.4" fill="white" />
                <rect y="22.8" width="64" height="2.4" fill="white" />
              </mask>
            </defs>
            <g mask="url(#ibm-stripes)" fill="#1F70C1">
              <rect x="2" y="0" width="12" height="26" />
              <text
                x="18"
                y="22.5"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight="900"
                fontSize="26"
                letterSpacing="-1.2"
              >
                BM
              </text>
            </g>
          </svg>
        </div>
      );

    case 'md-chamber':
      return (
        <div className="org-logo logo-md" aria-label="Maryland Chamber of Commerce emblem">
          <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
            <rect width="36" height="36" rx="8" fill="#1b1a17" />
            <clipPath id="md-clip">
              <rect x="4" y="8" width="28" height="20" rx="3" />
            </clipPath>
            <g clipPath="url(#md-clip)">
              {/* Calvert black & gold quarters */}
              <rect x="4" y="8" width="14" height="10" fill="#eab308" />
              <polygon points="4,8 9,8 4,18" fill="#171717" />
              <polygon points="11,8 16,8 11,18 6,18" fill="#171717" />
              <rect x="18" y="18" width="14" height="10" fill="#eab308" />
              <polygon points="18,18 23,18 18,28" fill="#171717" />
              <polygon points="25,18 30,18 25,28 20,28" fill="#171717" />
              {/* Crossland red & white quarters */}
              <rect x="18" y="8" width="14" height="10" fill="#ffffff" />
              <rect x="23" y="8" width="4" height="10" fill="#b91c1c" />
              <rect x="18" y="11" width="14" height="4" fill="#b91c1c" />
              <rect x="4" y="18" width="14" height="10" fill="#b91c1c" />
              <rect x="9" y="18" width="4" height="10" fill="#ffffff" />
              <rect x="4" y="21" width="14" height="4" fill="#ffffff" />
            </g>
          </svg>
        </div>
      );

    case 'secure-hw-lab':
    case 'sys-sec-lab':
    case 'gt-sga':
      return (
        <div className="org-logo logo-gt" aria-label="Georgia Tech emblem">
          <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
            <rect width="36" height="36" rx="8" fill="#003057" />
            <text
              x="18"
              y="23.5"
              textAnchor="middle"
              fill="#B3A369"
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontSize="16"
              letterSpacing="-1"
            >
              GT
            </text>
          </svg>
        </div>
      );

    case 'sen-hester':
      return (
        <div className="org-logo logo-capitol" aria-label="Maryland State Senate emblem">
          <svg viewBox="0 0 36 36" width="26" height="26" fill="none" aria-hidden="true">
            <path
              d="M18 6v4M14 14a4 4 0 0 1 8 0M10 18h16M12 18v8M16 18v8M20 18v8M24 18v8M8 26h20M11 14h14v4H11z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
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
        <svg viewBox="0 0 56 30" className="cert-svg" aria-label="Cisco logo">
          <g fill="#049FD9">
            <rect x="6" y="10" width="2.6" height="6" rx="1.3" />
            <rect x="11.5" y="7" width="2.6" height="9" rx="1.3" />
            <rect x="17" y="2" width="2.6" height="14" rx="1.3" />
            <rect x="22.5" y="7" width="2.6" height="9" rx="1.3" />
            <rect x="28" y="10" width="2.6" height="6" rx="1.3" />
            <rect x="33.5" y="7" width="2.6" height="9" rx="1.3" />
            <rect x="39" y="2" width="2.6" height="14" rx="1.3" />
            <rect x="44.5" y="7" width="2.6" height="9" rx="1.3" />
            <rect x="50" y="10" width="2.6" height="6" rx="1.3" />
            <text
              x="29"
              y="26.5"
              textAnchor="middle"
              fontFamily="Arial, sans-serif"
              fontWeight="700"
              fontSize="9.5"
              letterSpacing="1.6"
            >
              CISCO
            </text>
          </g>
        </svg>
      );

    case 'PwC':
      return (
        <svg viewBox="0 0 56 30" className="cert-svg" aria-label="PwC logo">
          <rect x="24" y="4" width="6" height="9" fill="#FFB600" />
          <rect x="30" y="7" width="6" height="6" fill="#EB8C00" />
          <rect x="36" y="2" width="5" height="11" fill="#D04A02" />
          <rect x="30" y="11" width="11" height="3" fill="#A32020" />
          <text
            x="28"
            y="26.5"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="14"
            fill="currentColor"
          >
            pwc
          </text>
        </svg>
      );

    case 'Goldman Sachs':
      return (
        <svg viewBox="0 0 64 30" className="cert-svg" aria-label="Goldman Sachs logo">
          <rect x="10" y="3" width="44" height="24" rx="3" fill="#5D87B8" />
          <text
            x="32"
            y="13.5"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="7.4"
            fill="#ffffff"
            letterSpacing="0.2"
          >
            Goldman
          </text>
          <text
            x="32"
            y="22.5"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="7.4"
            fill="#ffffff"
            letterSpacing="0.2"
          >
            Sachs
          </text>
        </svg>
      );

    case 'Vista Equity Partners':
    default:
      return (
        <svg viewBox="0 0 64 30" className="cert-svg" aria-label="Vista Equity Partners logo">
          <path d="M12 7h4.2l4.4 10.6L25 7h4.2l-6.6 15h-4L12 7Z" fill="#0F4C5C" />
          <text
            x="43"
            y="14"
            textAnchor="middle"
            fontFamily="'DM Sans', sans-serif"
            fontWeight="700"
            fontSize="7.2"
            letterSpacing="1"
            fill="#0F4C5C"
          >
            VISTA
          </text>
          <text
            x="43"
            y="21.5"
            textAnchor="middle"
            fontFamily="'DM Sans', sans-serif"
            fontSize="4.6"
            letterSpacing="0.8"
            fill="currentColor"
            opacity="0.7"
          >
            EQUITY
          </text>
        </svg>
      );
  }
}
