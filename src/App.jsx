import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Portfolio from "./pages/Portfolio";
import AISuggestions from "./pages/AiSuggestions";
import Settings from "./pages/Settings";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-100">
      <Topbar />

      <div className="flex">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />

        <main className="flex-1 p-6">
          {activePage === "dashboard" && <Dashboard />}
          {activePage === "portfolio" && <Portfolio />}
          {activePage === "ai" && <AISuggestions />}
          {activePage === "settings" && <Settings />}
        </main>
      </div>
    </div>
  );
}
