// tone adds a left edge: us | client | danger
export default function TableRow({ title, meta, tag, aside, tone }) {
  return (
    <div className={`ds-row ${tone ? `ds-row--${tone}` : ""}`}>
      <div>
        <div className="ds-row-title">{title}</div>
        {meta && <div className="ds-row-meta">{meta}</div>}
      </div>
      <div className="ds-row-tag">{tag}</div>
      <div className="ds-row-aside">{aside}</div>
    </div>
  );
}