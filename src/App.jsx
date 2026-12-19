import { HashRouter, Routes, Route } from "react-router-dom";
import { MODULES } from "./modules.js";
import { RoleProvider } from "./RoleContext.jsx";
import Shell from "./layout/Shell.jsx";
import Stub from "./screens/Stub.jsx";
import ModulePage from "./screens/ModulePage.jsx";
import DesignSystemPage from "./design-system/DesignSystemPage.jsx";

import { attentionItems, clientBundle } from "./data/selectors.js";

const att = attentionItems();
console.log("attention:", att.length,
  att.reduce((m, i) => ((m[i.module] = (m[i.module] || 0) + 1), m), {}));
const b = clientBundle("sunrise-foods");
console.log("sunrise:", { us: b.waitingOnUs.length, client: b.waitingOnClient.length, owesReply: b.owesReply });

export default function App() {
  return (
    <RoleProvider>
      <HashRouter>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Stub title="Home" />} />
            <Route path="clients/:clientId/call" element={<Stub title="Before the client call" />} />
            {MODULES.map((m) => (
              <Route key={m.id} path={m.id} element={<ModulePage module={m} />} />
            ))}
            <Route path="design-system" element={<DesignSystemPage />} />
            <Route path="*" element={<Stub title="Page not found" />} />
          </Route>
        </Routes>
      </HashRouter>
    </RoleProvider>
  );
}