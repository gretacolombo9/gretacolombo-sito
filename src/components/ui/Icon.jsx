/**
 * Icons: authored SVG on a 24px box with one consistent stroke weight.
 * Add a new one by adding an entry to `paths`.
 */
const paths = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.2v5l3.2 1.9" />
    </>
  ),
  phone: (
    <path d="M6.3 3.8h2.9l1.5 3.7-1.9 1.2a11.4 11.4 0 0 0 5.5 5.5l1.2-1.9 3.7 1.5v2.9a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.3 6a2 2 0 0 1 2-2.2Z" />
  ),
  pin: (
    <>
      <path d="M19 10.3c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10.2" r="2.6" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.4" width="18" height="13.2" rx="2.4" />
      <path d="m3.8 7 7.1 5.2a2 2 0 0 0 2.2 0L20.2 7" />
    </>
  ),
  check: <path d="m4.8 12.6 4.6 4.5 9.8-10.2" />,
  arrow: (
    <>
      <path d="M4.5 12h14" />
      <path d="m12.8 6.2 5.8 5.8-5.8 5.8" />
    </>
  ),
  close: (
    <>
      <path d="M6.4 6.4 17.6 17.6" />
      <path d="M17.6 6.4 6.4 17.6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7.5h16" />
      <path d="M4 12h16" />
      <path d="M4 16.5h16" />
    </>
  ),
};

export function Icon({ name, className = "w-5 h-5", strokeWidth = 1.6 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
