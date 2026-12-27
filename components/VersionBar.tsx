/* Version box: version, content date, next refresh. Update VERSION on every change. */
export const VERSION = "v1.2";
const UPDATED = "November 9, 2026";
const NEXT = "no fixed date";

export default function VersionBar() {
  return (
    <div className="verbar" id="verbar" role="group" aria-label="Version and data dates">
      <span className="vb-ver">{VERSION}</span>
      <span className="vb-date">Ideas last updated {UPDATED}</span>
      <span className="vb-fresh">Next refresh: {NEXT}</span>
    </div>
  );
}
