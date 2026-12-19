// tone: us | client | danger | success | neutral
export default function StatusTag({ tone = "neutral", children }) {
  return <span className={`ds-tag ds-tag--${tone}`}>{children}</span>;
}