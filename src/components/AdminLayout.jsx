import { Link, useLocation } from "react-router-dom";

export default function AdminLayout({ children }) {
  const location = useLocation();

  const links = [
    { path: "/admin", label: "📊 Dashboard" },
    { path: "/admin/users", label: "👤 Users" },
    { path: "/admin/products", label: "🛒 Products" },
  ];

  return (
    <div className="min-h-screen pt-24 px-6 flex gap-6">

      {/* SIDEBAR */}
      <div className="w-64 card bg-white dark:bg-gray-900 h-fit sticky top-24">

        <h2 className="font-bold mb-4 text-lg">Admin Panel</h2>

        <div className="space-y-2 text-sm">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-3 py-2 rounded ${
                location.pathname === link.path
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}