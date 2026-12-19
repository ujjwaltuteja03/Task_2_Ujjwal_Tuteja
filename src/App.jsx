import { HashRouter, Routes, Route } from "react-router-dom";
import { MODULES } from "./modules.js";
import { RoleProvider } from "./RoleContext.jsx";
import Shell from "./layout/Shell.jsx";
import Stub from "./screens/Stub.jsx";
import ModulePage from "./screens/ModulePage.jsx";
import DesignSystemPage from "./design-system/DesignSystemPage.jsx";
//import { attentionItems, clientBundle } from "./data/selectors.js";
import Home from "./screens/Home.jsx";
import ClientCall from "./screens/ClientCall.jsx";

export default function App() {
  return (
    <RoleProvider>
      <HashRouter>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Home />} />
            <Route path="clients/:clientId/call" element={<ClientCall />} />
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