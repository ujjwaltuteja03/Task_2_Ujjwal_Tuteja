// tone: info | warning | danger | success
export default function Alert({ tone = "info", title, children }) {
  return (
    <div className={`ds-alert ds-alert--${tone}`} role={tone === "danger" ? "alert" : "status"}>
      {title && <strong>{title}</strong>}
      <span>{children}</span>
    </div>
  );
}