// Small stroke icons, drawn on a 24px grid. Decorative unless given a title.
type P = { className?: string };
const base = (path: React.ReactNode) =>
  function Icon({ className = "size-5" }: P) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        {path}
      </svg>
    );
  };

export const HomeIcon = base(<><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5h4v5" /></>);
export const BookIcon = base(<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>);
export const CardsIcon = base(<><rect x="7" y="3" width="13" height="16" rx="2.5" /><path d="M4 7v11.5A2.5 2.5 0 0 0 6.5 21H15" /></>);
export const TestIcon = base(<><rect x="4" y="3" width="16" height="18" rx="2.5" /><path d="m8 9 1.5 1.5L12 8" /><path d="M14 9.5h3" /><path d="m8 15 1.5 1.5L12 14" /><path d="M14 15.5h3" /></>);
export const SparkIcon = base(<><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="m12 8 1.6 2.4L16 12l-2.4 1.6L12 16l-1.6-2.4L8 12l2.4-1.6z" /></>);
export const ChartIcon = base(<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>);
export const GridIcon = base(<><rect x="3" y="3" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" /></>);
export const UserIcon = base(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
export const CheckIcon = base(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const XIcon = base(<path d="M6 6l12 12M18 6 6 18" />);
export const ArrowRight = base(<path d="M5 12h14M13 6l6 6-6 6" />);
export const ArrowLeft = base(<path d="M19 12H5M11 6l-6 6 6 6" />);
export const ArrowUp = base(<path d="M12 19V5M6 11l6-6 6 6" />);
export const ArrowDown = base(<path d="M12 5v14M6 13l6 6 6-6" />);
export const ClockIcon = base(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>);
export const PlusIcon = base(<path d="M12 5v14M5 12h14" />);
export const TrashIcon = base(<><path d="M4 7h16M10 11v6M14 11v6" /><path d="M6 7l1 13h10l1-13M9 7V4h6v3" /></>);
