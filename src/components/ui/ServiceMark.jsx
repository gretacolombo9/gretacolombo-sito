/**
 * Service marks: small, concrete, one light stroke. They name the thing
 * instead of decorating: what you leave the first visit with, the rhythm of
 * the check-ups, the cases that need a doctor in the loop.
 */
const marks = {
  // Clipboard with measured lines: the assessment you walk out with.
  scheda: (
    <>
      <path d="M9 5.2H7.4A1.9 1.9 0 0 0 5.5 7.1v11.6a1.9 1.9 0 0 0 1.9 1.9h9.2a1.9 1.9 0 0 0 1.9-1.9V7.1a1.9 1.9 0 0 0-1.9-1.9H15" />
      <rect x="9" y="3.2" width="6" height="3.6" rx="1.3" />
      <path d="M8.6 12.4h6.8M8.6 15.8h4.2" />
    </>
  ),
  // Calendar with the recurring check-up marked.
  controlli: (
    <>
      <rect x="3.9" y="5.6" width="16.2" height="14.4" rx="2.4" />
      <path d="M3.9 10.1h16.2M8.4 3.4v4M15.6 3.4v4" />
      <path d="m9.1 15.2 1.9 1.9 3.9-4" />
    </>
  ),
  // Heart on a trace line: cases handled together with the treating doctor.
  cura: (
    <>
      <path d="M12 19.6s-6.6-4.1-6.6-8.6a3.6 3.6 0 0 1 6.6-2 3.6 3.6 0 0 1 6.6 2c0 4.5-6.6 8.6-6.6 8.6Z" />
      <path d="M3 13.3h3.1l1.3-2.4 1.9 4.2 1.6-3" />
    </>
  ),
};

export function ServiceMark({ name, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {marks[name]}
    </svg>
  );
}
