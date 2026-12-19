import { TODAY, CLIENTS, PEOPLE, PROJECTS, INVOICES, DEALS, OPENINGS, MESSAGES } from "./data.js";

const DAY = 864e5;
export const daysBetween = (a, b) =>
  Math.round((new Date(a.slice(0, 10)) - new Date(b.slice(0, 10))) / DAY);

export const getClient = (id) => CLIENTS.find((c) => c.id === id);
export const getPerson = (id) => PEOPLE.find((p) => p.id === id);
export const money = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const thread = (clientId) =>
  MESSAGES.filter((m) => m.clientId === clientId).sort((a, b) => a.at.localeCompare(b.at));

export const lastMessage = (clientId) => {
  const t = thread(clientId);
  return t[t.length - 1] ?? null;
};

// Every open record from all five modules, in one shape.
export function openItems() {
  const items = [];
  PROJECTS.filter((p) => p.status !== "done").forEach((p) =>
    items.push({
      key: `projects:${p.id}`, module: "projects", clientId: p.clientId,
      title: p.title, meta: `Projects · ${getPerson(p.owner).name}`,
      due: p.due, waitingOn: p.waitingOn, since: p.since, to: "/projects",
    }));
  INVOICES.filter((i) => i.status !== "paid").forEach((i) =>
    items.push({
      key: `finance:${i.id}`, module: "finance", clientId: i.clientId,
      title: `${i.number} · ${money(i.amount)}`,
      meta: `Finance · ${i.status === "draft" ? "Draft, to send" : i.status === "overdue" ? "Overdue invoice" : "Invoice sent"}`,
      due: i.due, waitingOn: i.waitingOn, since: i.since, to: "/finance",
    }));
  DEALS.filter((d) => !["won", "lost"].includes(d.stage)).forEach((d) =>
    items.push({
      key: `sales:${d.id}`, module: "sales", clientId: d.clientId,
      title: `${d.title} · ${money(d.value)}`, meta: `Sales · ${d.stage}`,
      due: d.due, waitingOn: d.waitingOn, since: d.since, to: "/sales",
    }));
  OPENINGS.filter((o) => o.status === "open").forEach((o) =>
    items.push({
      key: `hiring:${o.id}`, module: "hiring", clientId: o.clientId,
      title: o.title, meta: `Hiring · ${o.candidates} candidates`,
      due: o.due, waitingOn: o.waitingOn, since: o.since, to: "/hiring",
    }));
  return items;
}

// Home: what needs attention today, across all five modules.
export function attentionItems() {
  const out = [];
  for (const it of openItems()) {
    const late = it.due ? daysBetween(TODAY, it.due) : null; // positive = days late
    const waited = it.since ? daysBetween(TODAY, it.since) : 0;
    let reason = null, rank = 9;
    if (late > 0) { reason = `${late}d overdue`; rank = 0; }
    else if (late === 0) { reason = "Due today"; rank = 1; }
    else if (it.waitingOn === "client" && waited >= 3) { reason = `Client quiet for ${waited}d`; rank = 2; }
    if (reason) out.push({ ...it, reason, rank, waited });
  }
  for (const c of CLIENTS) {
    const m = lastMessage(c.id);
    if (m && m.from === "client") {
      const waited = daysBetween(TODAY, m.at);
      out.push({
        key: `clients:${m.id}`, module: "clients", clientId: c.id,
        title: `${m.author} wrote and is waiting for a reply`, meta: `Clients · ${c.name}`,
        due: null, waitingOn: "us", since: m.at.slice(0, 10),
        reason: waited === 0 ? "Today" : `${waited}d ago`, rank: 1, waited,
        to: `/clients/${c.id}/call`,
      });
    }
  }
  return out.sort((a, b) => a.rank - b.rank || b.waited - a.waited);
}

// Before the client call: everything for one client.
export function clientBundle(clientId) {
  const client = getClient(clientId);
  if (!client) return null;
  const items = openItems().filter((i) => i.clientId === clientId);
  const msgs = thread(clientId);
  const last = msgs[msgs.length - 1] ?? null;
  return {
    client,
    owner: getPerson(client.owner),
    items,
    waitingOnUs: items.filter((i) => i.waitingOn === "us"),
    waitingOnClient: items.filter((i) => i.waitingOn === "client"),
    thread: msgs,
    last,
    lastFromClient: [...msgs].reverse().find((m) => m.from === "client") ?? null,
    owesReply: last?.from === "client",
  };
}

export function dueLabel(i) {
  const late = i.due ? daysBetween(TODAY, i.due) : null;
  if (late > 0) return `${late}d overdue`;
  if (late === 0) return "Due today";
  if (i.waitingOn === "client" && i.since) return `Quiet ${daysBetween(TODAY, i.since)}d`;
  return late !== null ? `Due in ${-late}d` : "";
}