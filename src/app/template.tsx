/** Page transitions are CSS-only: a template remounts on every navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
