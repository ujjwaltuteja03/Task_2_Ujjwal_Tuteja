import { useState } from "react";
import "./DesignSystemPage.css";
import { Button, Input, StatusTag, Card, Tabs, TableRow, EmptyState, Alert } from "./index.js";

const COLOURS = [
  "bg", "surface", "surface-2", "border", "text", "text-soft", "text-muted",
  "accent", "accent-soft", "us", "us-bg", "client", "client-bg",
  "danger", "danger-bg", "success", "success-bg", "neutral", "neutral-bg",
];
const TYPE = [
  ["2xl", "Page title"], ["xl", "Section title"], ["lg", "Card title"],
  ["md", "Emphasis"], ["base", "Body text"], ["sm", "Secondary text"], ["xs", "Meta and tags"],
];
const SPACE = [1, 2, 3, 4, 5, 6, 7];

export default function DesignSystemPage() {
  const [tab, setTab] = useState("all");
  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  };

  return (
    <main className="dsp">
      <div className="dsp-head">
        <div>
          <h1>Design system</h1>
          <p className="dsp-note">Every screen in the app is built only from these tokens and components.</p>
        </div>
        <Button onClick={toggleTheme}>Toggle theme</Button>
      </div>

      <section>
        <h2>Colour</h2>
        <p className="dsp-note">Two status colours carry the key meaning: amber is waiting on us, teal is waiting on the client.</p>
        <div className="dsp-swatches">
          {COLOURS.map((c) => (
            <div className="dsp-swatch" key={c}>
              <i style={{ background: `var(--${c})` }} />
              <span>--{c}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Type scale</h2>
        {TYPE.map(([k, label]) => (
          <div className="dsp-type" key={k}>
            <code>--fs-{k}</code>
            <span style={{ fontSize: `var(--fs-${k})` }}>{label}</span>
          </div>
        ))}
      </section>

      <section>
        <h2>Spacing</h2>
        <p className="dsp-note">4px base unit.</p>
        {SPACE.map((n) => (
          <div className="dsp-space" key={n}>
            <code>--s-{n}</code>
            <i style={{ width: `var(--s-${n})` }} />
          </div>
        ))}
      </section>

      <section>
        <h2>Components</h2>

        <div className="dsp-demo">
          <h3>Button</h3>
          <div className="dsp-inline">
            <Button variant="primary">Primary</Button>
            <Button>Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </div>

        <div className="dsp-demo">
          <h3>Input</h3>
          <Input label="Client name" placeholder="Sunrise Foods" hint="Shown across every module." />
          <Input label="Email" defaultValue="not-an-email" error="Enter a valid email address." />
        </div>

        <div className="dsp-demo">
          <h3>Status tag</h3>
          <div className="dsp-inline">
            <StatusTag tone="us">Waiting on us</StatusTag>
            <StatusTag tone="client">Waiting on client</StatusTag>
            <StatusTag tone="danger">Overdue</StatusTag>
            <StatusTag tone="success">Paid</StatusTag>
            <StatusTag tone="neutral">Draft</StatusTag>
          </div>
        </div>

        <div className="dsp-demo">
          <h3>Card</h3>
          <Card title="Latest invoice" action={<Button size="sm">Open</Button>}>
            INV-2041 · ₹2,40,000 · due in 3 days
          </Card>
        </div>

        <div className="dsp-demo">
          <h3>Tabs</h3>
          <Tabs
            value={tab}
            onChange={setTab}
            tabs={[
              { id: "all", label: "All", count: 12 },
              { id: "us", label: "Waiting on us", count: 5 },
              { id: "client", label: "Waiting on client", count: 7 },
            ]}
          />
          <p className="dsp-note">Selected: {tab}</p>
        </div>

        <div className="dsp-demo">
          <h3>Table row</h3>
          <div className="ds-list">
            <TableRow tone="us" title="Final cut for Chai film" meta="Projects · Sunrise Foods"
              tag={<StatusTag tone="us">Waiting on us</StatusTag>} aside="Due today" />
            <TableRow tone="client" title="Approve storyboard v2" meta="Projects · Sunrise Foods"
              tag={<StatusTag tone="client">Waiting on client</StatusTag>} aside="3d waiting" />
          </div>
        </div>

        <div className="dsp-demo">
          <h3>Empty state</h3>
          <EmptyState title="Nothing needs attention" action={<Button variant="primary">Add a task</Button>}>
            New items from any module will appear here.
          </EmptyState>
        </div>

        <div className="dsp-demo">
          <h3>Alert</h3>
          <Alert tone="info" title="Heads up">The client call starts in 10 minutes.</Alert>
          <Alert tone="warning" title="Invoice due">INV-2041 is due in 3 days.</Alert>
          <Alert tone="danger" title="Overdue">The contract has been unsigned for 6 days.</Alert>
          <Alert tone="success" title="Approved">The client approved the script.</Alert>
        </div>
      </section>
    </main>
  );
}