import { useState } from "react";
import { Link } from "react-router-dom";
import { TODAY } from "../data/data.js";
import { openItems, daysBetween, dueLabel, getClient } from "../data/selectors.js";
import { useRole } from "../RoleContext.jsx";
import { EmptyState, StatusTag, TableRow, Tabs } from "../design-system/index.js";

const TAG = {
  us: ["us", "Waiting on us"],
  client: ["client", "Waiting on client"],
  none: ["neutral", "No action needed"],
};

export default function ModuleList({ module }) {
  const { role } = useRole();
  const [tab, setTab] = useState("all");

  const items = openItems()
    .filter((i) => i.module === module.id)
    .sort((a, b) => (a.due ?? "9999").localeCompare(b.due ?? "9999"));
  const shown = tab === "all" ? items : items.filter((i) => i.waitingOn === tab);
  const canOpenClient = role.modules.includes("clients");

  return (
    <div className="page">
      <header className="page-head">
        <h1>{module.label}</h1>
        <p className="page-note">{items.length} open across all clients</p>
      </header>

      <Tabs
        label={`${module.label} filter`}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "all", label: "All", count: items.length },
          { id: "us", label: "Waiting on us", count: items.filter((i) => i.waitingOn === "us").length },
          { id: "client", label: "Waiting on client", count: items.filter((i) => i.waitingOn === "client").length },
        ]}
      />

      {shown.length ? (
        <div className="ds-list">
          {shown.map((i) => {
            const [tone, label] = TAG[i.waitingOn ?? "none"];
            const overdue = i.due && daysBetween(TODAY, i.due) > 0;
            const client = getClient(i.clientId);
            const row = (
              <TableRow
                tone={overdue ? "danger" : i.waitingOn ?? undefined}
                title={i.title}
                meta={`${client ? client.name : "Internal"} · ${i.meta.split(" · ").slice(1).join(" · ")}`}
                tag={<StatusTag tone={tone}>{label}</StatusTag>}
                aside={dueLabel(i)}
              />
            );
            return client && canOpenClient ? (
              <Link key={i.key} to={`/clients/${client.id}/call`} className="call-link">{row}</Link>
            ) : (
              <div key={i.key}>{row}</div>
            );
          })}
        </div>
      ) : (
        <EmptyState title="Nothing here">No {module.label.toLowerCase()} items match this filter.</EmptyState>
      )}
    </div>
  );
}