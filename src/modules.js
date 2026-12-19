export const MODULES = [
  { id: "projects", label: "Projects" },
  { id: "clients", label: "Clients" },
  { id: "finance", label: "Finance" },
  { id: "hiring", label: "Hiring" },
  { id: "sales", label: "Sales" },
];

export const ROLES = [
  { id: "everyone", label: "Everyone", modules: ["projects", "clients", "finance", "hiring", "sales"] },
  { id: "editor", label: "Editor", modules: ["projects", "clients"] },
  { id: "finance-lead", label: "Finance lead", modules: ["finance", "sales"] },
];