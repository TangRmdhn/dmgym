import React from "react";

const iconSymbols = {
  "icon-grid": (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.2" />
      <rect x="14" y="3" width="7" height="7" rx="1.2" />
      <rect x="3" y="14" width="7" height="7" rx="1.2" />
      <rect x="14" y="14" width="7" height="7" rx="1.2" />
    </>
  ),
  "icon-members": (
    <>
      <path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20" />
      <circle cx="9.5" cy="7.5" r="4" />
      <path d="M17 4a4 4 0 0 1 0 7.7M21 20v-1.5a4 4 0 0 0-3-3.87" />
    </>
  ),
  "icon-user-plus": (
    <>
      <path d="M15 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20" />
      <circle cx="8.5" cy="7.5" r="4" />
      <path d="M18 8v6M15 11h6" />
    </>
  ),
  "icon-checkin": (
    <>
      <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
      <path d="m8 12 2.5 2.5L16.5 9" />
    </>
  ),
  "icon-receipt": (
    <>
      <path d="M5 3v18l3-2 4 2 4-2 3 2V3l-3 2-4-2-4 2-3-2Z" />
      <path d="M9 9h6M9 13h6M9 17h3" />
    </>
  ),
  "icon-wallet": (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2" />
      <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H5a2 2 0 0 1-2-2Z" />
      <path d="M17 14h.01" />
    </>
  ),
  "icon-id-card": (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3" />
    </>
  ),
  "icon-calendar": (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01M16 17h.01" />
    </>
  ),
  "icon-chart": (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 6-7" />
      <path d="M16 6h4v4" />
    </>
  ),
  "icon-search": (
    <>
      <circle cx="10.8" cy="10.8" r="7.2" />
      <path d="m16.2 16.2 4.3 4.3" />
    </>
  ),
  "icon-bell": (
    <>
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  "icon-chevron-down": <path d="m6 9 6 6 6-6" />,
  "icon-chevron-right": <path d="m9 18 6-6-6-6" />,
  "icon-chevron-left": <path d="m15 18-6-6 6-6" />,
  "icon-plus": <path d="M12 5v14M5 12h14" />,
  "icon-minus": <path d="M5 12h14" />,
  "icon-check": <path d="m4 12 5 5 11-11" />,
  "icon-arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  "icon-arrow-down-right": <path d="M7 7l10 10M17 8v9H8" />,
  "icon-arrow-right": <path d="M4 12h15M13 6l6 6-6 6" />,
  "icon-download": (
    <>
      <path d="M12 4v11M7 10l5 5 5-5" />
      <path d="M4 20h16" />
    </>
  ),
  "icon-clock": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  "icon-menu": <path d="M4 6h16M4 12h16M4 18h16" />,
  "icon-close": <path d="m18 6-12 12M6 6l12 12" />,
  "icon-more": (
    <>
      <circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  "icon-location": (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  "icon-filter": (
    <>
      <path d="M4 6h16M7 12h10m-7 6h4" />
      <circle cx="8" cy="6" r="1.4" fill="currentColor" />
      <circle cx="15" cy="12" r="1.4" fill="currentColor" />
      <circle cx="10" cy="18" r="1.4" fill="currentColor" />
    </>
  ),
  "icon-settings": (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.9 19.3a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.14.6.65 1.05 1.27 1.05H21a2 2 0 1 1 0 4h-.09c-.62 0-1.13.45-1.27 1.05Z" />
    </>
  ),
  "icon-ticket": (
    <>
      <path d="M3 9V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6Z" />
      <path d="M13 5v2M13 11v2M13 17v2" />
    </>
  ),
  "icon-dumbbell": (
    <path d="M6.5 6.5v11M3.5 9v5M17.5 6.5v11M20.5 9v5M6.5 12h11" />
  ),
  "icon-bottle": (
    <>
      <path d="M9 3h6v3l-1 1v2a5 5 0 0 1 3 4.58V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-6.42A5 5 0 0 1 10 9V7L9 6V3Z" />
      <path d="M7 15h10" />
    </>
  ),
  "icon-box": (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </>
  ),
  "icon-alert": (
    <>
      <path d="M12 4 3 20h18L12 4Z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  "icon-info": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
};

export function Icon({ name, size, className = "" }) {
  return (
    <svg
      className={`icon${size ? ` icon--${size}` : ""}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
    >
      {iconSymbols[name] || null}
    </svg>
  );
}
