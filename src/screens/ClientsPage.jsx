import { Link } from "react-router-dom";
import { CLIENTS } from "../data/data.js";
import { clientBundle, daysBetween } from "../data/selectors.js";
import { TODAY } from "../data/data.js";
import { useRole } from "../RoleContext.jsx";
import { Card, StatusTag } from "../design-system/index.js";
import "./clients-page.css";

export default function ClientsPage() {
  const { role } = useRole();
  return (
    <div className="page">
      <header className="page-head">
        <h1>Clients</h1>
        <p className="page-note">{CLIENTS.length} clients. Open a card to prepare for a call.</p>
      </header>

      <div className="clients-grid">
        {CLIENTS.map((c) => {
          const b = clientBundle(c.id);
          const items = b.items.filter((i) => role.modules.includes(i.module));
          const us = items.filter((i) => i.waitingOn === "us").length;
          const them = items.filter((i) => i.waitingOn === "client").length;
          const days = b.last ? daysBetween(TODAY, b.last.at) : null;
          return (
            <Card
              key={c.id}
              title={c.name}
              action={
                b.owesReply
                  ? <StatusTag tone="us">We owe a reply</StatusTag>
                  : <StatusTag tone="client">Waiting on client</StatusTag>
              }
            >
              <p className="page-note">{c.contact.name}, {c.contact.role}</p>
              <p className="clients-counts">
                <span><strong>{us}</strong> waiting on us</span>
                <span><strong>{them}</strong> waiting on client</span>
              </p>
              <p className="page-note">
                {b.last ? `Last message ${days === 0 ? "today" : `${days}d ago`}, from ${b.last.from === "client" ? c.contact.name.split(" ")[0] : "us"}` : "No messages yet"}
              </p>
              <Link className="ds-btn ds-btn--secondary ds-btn--sm" to={`/clients/${c.id}/call`}>
                Prepare for call
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}