const Navbar = ()=>{
    return(
        <header className="h-16 bg-white shadow p-4 flex items-center justify-between">
                <h1 className="text-xl font-bold">SRM System</h1>
                <button className="text-white bg-red-500 py-1 px-3 rounded hover:bg-red-600 cursor-pointer">Logout</button>
        </header>
    );
};
export default Navbar;