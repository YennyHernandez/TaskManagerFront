import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Dashboard() {
  const auth = useAuth();
  if (!auth) return <div>Loading...</div>;
  const { username, logout } = auth;

  const [activeSection, setActiveSection] = useState<'tasks' | 'states'>('tasks');

  const navigation = [
    { name: 'Tareas', href: '/dashboard/tasks', section: 'tasks' as const },
    { name: 'Estados', href: '/dashboard/states', section: 'states' as const },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sistema de Gestión de Tareas</h1>
              <p className="text-gray-600">Bienvenido, {username}</p>
            </div>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors duration-200"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <nav className="flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setActiveSection(item.section)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeSection === item.section
                    ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-500'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Content */}
        <Outlet />
      </div>
    </div>
  );
}
