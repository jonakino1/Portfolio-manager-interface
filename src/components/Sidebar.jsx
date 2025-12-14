export default function Sidebar({ activePage, setActivePage }) {
  const menu = [
    { id: "dashboard", label: "Dashboard" },
    { id: "portfolio", label: "My Portfolio" },
    { id: "ai", label: "AI Suggestions" },
    { id: "settings", label: "Settings" },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg min-h-screen">
      <nav className="p-4 space-y-2">
        {menu.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
              activePage === item.id
                ? "bg-indigo-100 text-indigo-600"
                : "hover:bg-gray-100"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
