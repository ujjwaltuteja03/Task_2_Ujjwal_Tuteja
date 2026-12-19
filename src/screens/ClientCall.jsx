import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { TODAY, CLIENTS } from "../data/data.js";
import { clientBundle, daysBetween } from "../data/selectors.js";
import { MODULES } from "../modules.js";
import { useRole } from "../RoleContext.jsx";
import { Alert, Button, Card, EmptyState, StatusTag, TableRow, Tabs } from "../design-system/index.js";
import "./client-call.css";

function when(at) {
  const d = daysBetween(TODAY, at);
  const time = new Date(at).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  const day = d === 0 ? "Today" : d === 1 ? "Yesterday" : `${d} days ago`;
  return `${day}, ${time}`;
}

function asideFor(i) {
  const late = i.due ? daysBetween(TODAY, i.due) : null;
  if (late > 0) return `${late}d overdue`;
  if (late === 0) return "Due today";
  if (i.waitingOn === "client" && i.since) return `Quiet ${daysBetween(TODAY, i.since)}d`;
  return late !== null ? `Due in ${-late}d` : "";
}

function ItemRow({ item }) {
  const onClient = item.waitingOn === "client";
  const overdue = item.due && daysBetween(TODAY, item.due) > 0;
  return (
    <Link to={item.to} className="call-link">
      <TableRow
        tone={overdue ? "danger" : onClient ? "client" : "us"}
        title={item.title}
        meta={item.meta}
        tag={<StatusTag tone={onClient ? "client" : "us"}>{onClient ? "Waiting on client" : "Waiting on us"}</StatusTag>}
        aside={asideFor(item)}
      />
    </Link>
  );
}

function Section({ title, note, items }) {
  return (
    <section className="call-section">
      <h2>{title}</h2>
      <p className="page-note">{note}</p>
      {items.length ? (
        <div className="ds-list">{items.map((i) => <ItemRow key={i.key} item={i} />)}</div>
      ) : (
        <p className="page-note">Nothing here.</p>
      )}
    </section>
  );
}

export default function ClientCall() {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const { role } = useRole();
  const [tab, setTab] = useState("open");

  const home = <Button variant="primary" onClick={() => navigate("/")}>Back to Home</Button>;

  if (!role.modules.includes("clients")) {
    return (
      <div className="page">
        <EmptyState title="Clients isn't part of this view" action={home}>
          Change the view in the sidebar to see client pages.
        </EmptyState>
      </div>
    );
  }

  const b = clientBundle(clientId);
  if (!b) {
    return (
      <div className="page">
        <EmptyState title="Client not found" action={home}>No client matches this link.</EmptyState>
      </div>
    );
  }

  const seen = (list) => list.filter((i) => role.modules.includes(i.module));
  const onUs = seen(b.waitingOnUs);
  const onClient = seen(b.waitingOnClient);
  const mods = MODULES.filter((m) => m.id !== "clients" && role.modules.includes(m.id)).map((m) => {
    const mi = seen(b.items).filter((i) => i.module === m.id);
    return { ...m, open: mi.length, quiet: mi.filter((i) => i.waitingOn === "client").length };
  });
  const said = b.lastFromClient;
  const thread = [...b.thread].reverse();

  return (
    <div className="page">
      <header className="page-head call-head">
        <div>
          <h1>{b.client.name}</h1>
          <p className="page-note">
            {b.client.contact.name}, {b.client.contact.role} · Account owner: {b.owner.name}
          </p>
        </div>
        <select
          className="call-select"
          aria-label="Choose client"
          value={clientId}
          onChange={(e) => navigate(`/clients/${e.target.value}/call`)}
        >
          {CLIENTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </header>

      <div className="call-stack">
        {b.owesReply ? (
          <Alert tone="warning" title="We owe a reply">
            {b.last.author} wrote {when(b.last.at).toLowerCase()} and nobody has answered yet.
          </Alert>
        ) : b.last ? (
          <Alert tone="info" title="Waiting on the client">
            We last wrote {when(b.last.at).toLowerCase()} ({b.last.author}). They haven't replied.
          </Alert>
        ) : null}

        {said ? (
          <Card
            title={`Last thing ${said.author.split(" ")[0]} said`}
            action={<StatusTag tone="client">{when(said.at)}</StatusTag>}
          >
            <blockquote className="call-quote">“{said.text}”</blockquote>
            <p className="call-by">{said.author}, {b.client.contact.role}</p>
          </Card>
        ) : (
          <Card title="Last thing the client said">
            <p className="page-note">No messages from this client yet.</p>
          </Card>
        )}

        <div className="call-mods">
          {mods.map((m) => (
            <div className="call-mod" key={m.id}>
              <strong>{m.open}</strong>
              <span>{m.label} open{m.quiet ? ` · ${m.quiet} with client` : ""}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="call-body">
        <Tabs
          label="Call prep"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "open", label: "Open items", count: onUs.length + onClient.length },
            { id: "thread", label: "Conversation", count: b.thread.length },
          ]}
        />

        {tab === "open" ? (
          <>
            <Section title="Waiting on us" note="What we owe them. Have an answer ready." items={onUs} />
            <Section title="Waiting on the client" note="What to ask them for on the call." items={onClient} />
          </>
        ) : (
          <div className="call-thread">
            {thread.map((m) => (
              <Card key={m.id}>
                <div className="call-msg-head">
                  <StatusTag tone={m.from === "client" ? "client" : "us"}>{m.from === "client" ? "Client" : "Us"}</StatusTag>
                  <span>{m.author} · {when(m.at)}</span>
                </div>
                {m.text}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}