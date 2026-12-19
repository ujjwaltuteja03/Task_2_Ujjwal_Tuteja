import { Link } from "react-router-dom";
import { TODAY } from "../data/data.js";
import { attentionItems, getClient } from "../data/selectors.js";
import { useRole } from "../RoleContext.jsx";
import { Card, TableRow, StatusTag, EmptyState } from "../design-system/index.js";
import "./home.css";

const dateLabel = new Date(TODAY).toLocaleDateString("en-IN", {
  weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
});

function Row({ item }) {
  const client = getClient(item.clientId);
  const onClient = item.waitingOn === "client";
  const tone = item.rank === 0 ? "danger" : onClient ? "client" : "us";
  return (
    <Link to={item.to} className="home-link">
      <TableRow
        tone={tone}
        title={item.title}
        meta={`${item.meta}${client ? ` · ${client.name}` : ""}`}
        tag={<StatusTag tone={onClient ? "client" : "us"}>{onClient ? "Waiting on client" : "Waiting on us"}</StatusTag>}
        aside={item.reason}
      />
    </Link>
  );
}

function Section({ title, note, items, emptyText }) {
  return (
    <section className="home-section">
      <h2>{title}<span className="home-count">{items.length}</span></h2>
      <p className="page-note">{note}</p>
      {items.length ? (
        <div className="ds-list">{items.map((i) => <Row key={i.key} item={i} />)}</div>
      ) : (
        <EmptyState title="All clear">{emptyText}</EmptyState>
      )}
    </section>
  );
}

export default function Home() {
  const { role } = useRole();
  const items = attentionItems().filter((i) => role.modules.includes(i.module));
  const onUs = items.filter((i) => i.waitingOn !== "client");
  const onClient = items.filter((i) => i.waitingOn === "client");
  const overdue = items.filter((i) => i.rank === 0).length;

  return (
    <div className="page">
      <header className="page-head">
        <h1>Today</h1>
        <p className="page-note">{dateLabel}</p>
      </header>

      <div className="home-stats">
        <Card title="Waiting on us"><p className="home-stat home-stat--us">{onUs.length}</p></Card>
        <Card title="Waiting on client"><p className="home-stat home-stat--client">{onClient.length}</p></Card>
        <Card title="Overdue"><p className="home-stat home-stat--danger">{overdue}</p></Card>
      </div>

      <Section
        title="Waiting on us"
        note="Due today, overdue, or a client message we haven't answered."
        items={onUs}
        emptyText="Nothing is waiting on us right now."
      />
      <Section
        title="Waiting on the client"
        note="Overdue or quiet for 3 days or more. A nudge may help."
        items={onClient}
        emptyText="Nothing is waiting on a client right now."
      />
    </div>
  );
}