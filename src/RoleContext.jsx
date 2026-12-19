import { createContext, useContext, useEffect, useState } from "react";
import { ROLES } from "./modules.js";

const RoleContext = createContext(null);

function initialRole() {
  try {
    const saved = localStorage.getItem("role");
    if (ROLES.some((r) => r.id === saved)) return saved;
  } catch (e) {}
  return "everyone";
}

export function RoleProvider({ children }) {
  const [roleId, setRoleId] = useState(initialRole);
  useEffect(() => {
    try { localStorage.setItem("role", roleId); } catch (e) {}
  }, [roleId]);
  const role = ROLES.find((r) => r.id === roleId);
  return <RoleContext.Provider value={{ role, setRoleId }}>{children}</RoleContext.Provider>;
}

export const useRole = () => useContext(RoleContext);