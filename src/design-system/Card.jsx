export default function Card({ title, action, children }) {
  return (
    <section className="ds-card">
      {(title || action) && (
        <div className="ds-card-head">
          <h3 className="ds-card-title">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}