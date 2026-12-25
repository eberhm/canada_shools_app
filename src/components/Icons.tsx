// Tab-bar icons: outline when inactive, filled when active.
type P = { filled?: boolean }
const base = { width: 26, height: 26, viewBox: '0 0 24 24', 'aria-hidden': true } as const

export const MapIcon = ({ filled }: P) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={filled ? 0 : 1.8} strokeLinejoin="round">
    {filled ? (
      <path d="M8.5 3.2 3.6 5.1A1 1 0 0 0 3 6v13.6a.8.8 0 0 0 1.1.7L8.5 18.6V3.2Zm1.5-.1v15.5l4 1.9V5l-4-1.9Zm5.5 2V20.8l4.9-1.9a1 1 0 0 0 .6-.9V4.4a.8.8 0 0 0-1.1-.7l-4.4 1.4Z" />
    ) : (
      <path d="M9 4 3.6 6v14L9 18l6 2 5.4-2V4L15 6 9 4Zm0 0v14m6-12v14" />
    )}
  </svg>
)

export const SchoolIcon = ({ filled }: P) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={filled ? 0 : 1.8} strokeLinejoin="round">
    {filled ? (
      <path d="M12 2.5 1.5 8l10.5 5.5L20 9.3V15h2V8L12 2.5ZM5 12.2v4.3c0 1.9 3.1 4 7 4s7-2.1 7-4v-4.3l-7 3.6-7-3.6Z" />
    ) : (
      <path d="M12 3.5 2.5 8.5 12 13.5l9.5-5L12 3.5Zm-6 7.2v5.3c0 1.7 2.7 3.5 6 3.5s6-1.8 6-3.5v-5.3m3.5-2.2V15" strokeLinecap="round" />
    )}
  </svg>
)

export const CompareIcon = ({ filled }: P) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={filled ? 0 : 1.8} strokeLinejoin="round">
    {filled ? (
      <path d="M3 5a2 2 0 0 1 2-2h5v18H5a2 2 0 0 1-2-2V5Zm9-2h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7V3Z" />
    ) : (
      <path d="M5 3.8h14a1.2 1.2 0 0 1 1.2 1.2v14a1.2 1.2 0 0 1-1.2 1.2H5A1.2 1.2 0 0 1 3.8 19V5A1.2 1.2 0 0 1 5 3.8Zm7 0v16.4M6.5 8h3m5 0h3m-11 4h3m5 0h3" strokeLinecap="round" />
    )}
  </svg>
)

export const AreaIcon = ({ filled }: P) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={filled ? 0 : 1.8} strokeLinejoin="round">
    {filled ? (
      <path d="M12 2a7.5 7.5 0 0 0-7.5 7.5c0 5.3 6.4 11.6 6.7 11.9a1.2 1.2 0 0 0 1.6 0c.3-.3 6.7-6.6 6.7-11.9A7.5 7.5 0 0 0 12 2Zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z" />
    ) : (
      <>
        <path d="M12 21s-6.5-6.2-6.5-11.5a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    )}
  </svg>
)

export const ChevronLeft = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M15 5l-7 7 7 7" />
  </svg>
)

export const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M9 5l7 7-7 7" />
  </svg>
)
