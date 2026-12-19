export default function Button({ variant = "secondary", size, className = "", ...props }) {
  const cls = `ds-btn ds-btn--${variant} ${size === "sm" ? "ds-btn--sm" : ""} ${className}`;
  return <button type="button" className={cls} {...props} />;
}