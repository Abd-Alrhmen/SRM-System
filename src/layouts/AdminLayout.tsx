import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
const AdminLayout = ()=>{
    return(
        <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Navbar />
                <main className="flex-1 p-4 bg-gray-50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
export default AdminLayout;