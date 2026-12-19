import { useNavigate } from "react-router-dom";
import { MODULES } from "../modules.js";
import { useRole } from "../RoleContext.jsx";
import { Button, EmptyState } from "../design-system/index.js";
import ModuleList from "./ModuleList.jsx";
import ClientsPage from "./ClientsPage.jsx";

export default function ModulePage({ module }) {
  const { role } = useRole();
  const navigate = useNavigate();

  if (!role.modules.includes(module.id)) {
    const mine = MODULES.filter((m) => role.modules.includes(m.id)).map((m) => m.label).join(" and ");
    return (
      <div className="page">
        <EmptyState
          title={`${module.label} isn't part of this view`}
          action={<Button variant="primary" onClick={() => navigate("/")}>Back to Home</Button>}
        >
          The {role.label} view only includes {mine}. Change the view in the sidebar to see it.
        </EmptyState>
      </div>
    );
  }
  return module.id === "clients" ? <ClientsPage /> : <ModuleList module={module} />;
}