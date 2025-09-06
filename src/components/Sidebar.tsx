import { Link } from "react-router-dom";
import { LayoutDashboard, Settings, User } from 'lucide-react';
const Sidebar = () => {
  return (
        <aside className="w-64 bg-blue-600 text-white flex flex-col min-h-screen">
            <div className="h-16 text-xl font-bold text-white flex justify-center           items-center border-b border-blue-500"
            >
                SRM System
            </div>
            {/* Links */}
            <nav className="flex-1 p-4 space-y-2">
                <Link to="/admin/dashboard" className="flex items-center gap-2 p-2 rounded hover:bg-blue-500"
                >
                    <LayoutDashboard size={20}/> Dashboard
                </Link>
                <Link to="/admin/students" className="flex items-center gap-2 p-2 rounded hover:bg-blue-500"
                >
                    <User size={20}/>Students
                </Link>
                <Link to="/admin/settings" className="flex items-center gap-2 p-2 rounded hover:bg-blue-500"
                >
                    <Settings size={20}/> Settings
                </Link>
            </nav>
        </aside>
    );
};

export default Sidebar;
