export default function Tabs({ tabs, value, onChange, label = "Sections" }) {
  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.id === value);
    if (e.key === "ArrowRight") onChange(tabs[(i + 1) % tabs.length].id);
    if (e.key === "ArrowLeft") onChange(tabs[(i - 1 + tabs.length) % tabs.length].id);
  };
  return (
    <div className="ds-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={t.id === value}
          tabIndex={t.id === value ? 0 : -1}
          className="ds-tab"
          onClick={() => onChange(t.id)}
        >
          {t.label}
          {t.count != null && <span className="ds-tab-count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}