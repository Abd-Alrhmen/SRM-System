import { Route, Routes } from "react-router-dom"
// Pages
import Login from "../Pages/Login"
import AdminDashboard from "../Pages/AdminDashboard"
import StudentDashboard from "../Pages/StudentDashboard"
import AdminLayout from "../layouts/AdminLayout";
import Students from "../Pages/Students";
import Settings from "../Pages/Settings";

const AppRoutes = ()=>{
    return(
        <Routes>
            <Route path="/" element={<Login />}/>
            {/* Admin */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />}/>
                <Route path="students" element={<Students />}/>
                <Route path="settings" element={<Settings />}/>
            </Route>
            {/* Student */}
            <Route path="/student" element={<StudentDashboard />}/>
        </Routes>
    );
};
export default AppRoutes