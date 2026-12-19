import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { MODULES, ROLES } from "../modules.js";
import { useRole } from "../RoleContext.jsx";
import { Button } from "../design-system/index.js";
import "./shell.css";

export default function Shell() {
  const { role, setRoleId } = useRole();
  const [open, setOpen] = useState(false);
  const visible = MODULES.filter((m) => role.modules.includes(m.id));
  const hasClients = role.modules.includes("clients");

  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  };

  return (
    <div className="shell">
      <header className="shell-top">
        <span className="shell-brand">Studio Hub</span>
        <Button size="sm" aria-expanded={open} aria-controls="side" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </Button>
      </header>

      <aside id="side" className={`shell-side ${open ? "is-open" : ""}`}>
        <div className="shell-brand">Studio Hub</div>

        <nav aria-label="Main" onClick={() => setOpen(false)}>
          <NavLink to="/" end className="shell-link">Home</NavLink>
          {hasClients && (
            <NavLink to="/clients/sunrise-foods/call" className="shell-link">Before the client call</NavLink>
          )}

          <p className="shell-label">Modules</p>
          {visible.map((m) => (
            <NavLink key={m.id} to={`/${m.id}`} className="shell-link">{m.label}</NavLink>
          ))}

          <p className="shell-label">Reference</p>
          <NavLink to="/design-system" className="shell-link">Design system</NavLink>
        </nav>

        <div className="shell-foot">
          <label htmlFor="view-as">View as</label>
          <select id="view-as" className="ds-input" value={role.id} onChange={(e) => setRoleId(e.target.value)}>
            {ROLES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
          </select>
          <Button size="sm" onClick={toggleTheme}>Toggle theme</Button>
        </div>
      </aside>

      <main className="shell-main">
        <Outlet />
      </main>
    </div>
  );
}