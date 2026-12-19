export default function Stub({ title, children }) {
  return (
    <div className="page">
      <header className="page-head">
        <h1>{title}</h1>
        {children ?? <p className="page-note">Built in a later step.</p>}
      </header>
    </div>
  );
}