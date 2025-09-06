import { useNavigate } from "react-router-dom"

export default function Login() {
    const navigate = useNavigate();
    const handleAdminLogin = ()=>{
        navigate("/admin");
    }
    const handleStudentLogin = () => {
        navigate("/student");
    }
    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
            <h1 className="text-2xl font-bold text-center mb-6">Login</h1>
            <div className="space-y-4">
                <input 
                    type="email" 
                    placeholder="Email"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input 
                    type="password" 
                    placeholder="Password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300" 
                />
            </div>
            <button onClick={handleAdminLogin} className="w-full rounded-lg py-2 mt-6 text-white bg-blue-600 hover:bg-blue-700 transition">Login as Admin</button>
            <button onClick={handleStudentLogin} className="w-full rounded-lg py-2 mt-6 text-white bg-blue-600 hover:bg-blue-700 transition">Login as Student</button>
        </div>
    </div>
  )
}
