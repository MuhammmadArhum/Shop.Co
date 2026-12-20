import "./project.css"
import img from "../assets/Cart.svg"
import img1 from "../assets/Profile.svg"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { getCurrentUserRole } from "../utils/authClient"

export default function Navbar() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const isAdmin = getCurrentUserRole() === 'Admin';

    const handleLogout = async () => {
        const token = localStorage.getItem('accessToken');

        try {
            // 1. Call your API to delete/revoke the token in the DB
            // Assuming you have this endpoint in your C# backend
            await fetch('/api/Auth/logout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ token: token })
            });

            // 2. Clear client-side storage
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');

            // 3. Redirect user to login page
            navigate('/login'); 
        } catch (error) {
            console.error("Logout failed:", error);
            alert("An error occurred while logging out.");
        }
    };

    const linkCls = "relative cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-black after:transition-transform after:duration-300 hover:after:scale-x-100";
    const links = ["Shop", "On Sale", "New Arrivals", "Brands"];
    const chatPath = isAdmin ? "/admin/chat" : "/chat";

    return (
        <header className="relative w-full">
            <div className="mx-auto flex h-[64px] lg:h-[88px] max-w-[1440px] items-center gap-3 lg:gap-10 px-4 sm:px-8 xl:px-[8%]">
                <button
                    className="lg:hidden text-xl w-9 h-9 flex items-center justify-center active:scale-90 transition-transform"
                    onClick={() => setMenuOpen(o => !o)}
                    aria-label="Menu"
                    aria-expanded={menuOpen}
                >
                    <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
                </button>

                <Link to="/" className="shrink-0 transition-transform duration-300 hover:scale-[1.03]">
                    <p className="font-black text-[22px] lg:text-2xl font-['integral CF'] whitespace-nowrap">SHOP.CO</p>
                </Link>

                <nav className="hidden lg:block">
                    <ul className="flex gap-x-6 xl:gap-x-[22px]">
                        {links.map(l => <li key={l} className={linkCls}>{l}</li>)}
                    </ul>
                </nav>

                <div className="hidden lg:flex flex-1 items-center gap-3 h-[48px] rounded-[62px] bg-[#F0F0F0] px-4 transition-all duration-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-black/20 focus-within:shadow-md">
                    <i className="fa-solid fa-magnifying-glass text-gray-500"></i>
                    <input className="w-full bg-transparent outline-none" type="text" placeholder="Search for Product" />
                </div>

                <div className="ml-auto lg:ml-0 flex items-center gap-3 sm:gap-4">
                    <button
                        className="lg:hidden w-9 h-9 flex items-center justify-center transition-transform hover:scale-110 active:scale-90"
                        onClick={() => setSearchOpen(o => !o)}
                        aria-label="Search"
                    >
                        <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <Link to="/Cart" className="transition-transform duration-200 hover:scale-110">
                        <img className="w-6 h-[26px]" src={img} alt="Cart" />
                    </Link>
                    <Link to="/Profile" className="transition-transform duration-200 hover:scale-110">
                        <img className="w-6 h-[26px]" src={img1} alt="Profile" />
                    </Link>
                    {isAdmin && (
                        <Link to="/admin/products" className={`hidden lg:block text-sm font-semibold ${linkCls}`}>Products</Link>
                    )}
                    <Link to={chatPath} className="hidden sm:block transition-transform duration-200 hover:scale-110">
                        <i className="fa-regular fa-message"></i>
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="hidden sm:flex items-center gap-2 hover:opacity-75 transition-opacity"
                    >
                        <p className="font-[integral CF] text-black">Logout</p>
                    </button>
                </div>
            </div>

            {searchOpen && (
                <div className="lg:hidden animate-slide-down px-4 sm:px-8 pb-3">
                    <div className="flex items-center gap-3 h-[44px] rounded-[62px] bg-[#F0F0F0] px-4 focus-within:bg-white focus-within:ring-2 focus-within:ring-black/20">
                        <i className="fa-solid fa-magnifying-glass text-gray-500"></i>
                        <input className="w-full bg-transparent outline-none" type="text" placeholder="Search for Product" autoFocus />
                    </div>
                </div>
            )}

            {menuOpen && (
                <nav className="lg:hidden animate-slide-down absolute left-0 right-0 top-full z-40 border-t border-gray-200 bg-white px-4 sm:px-8 py-4 shadow-lg">
                    <ul className="flex flex-col gap-4 text-lg">
                        {links.map(l => <li key={l} onClick={() => setMenuOpen(false)}>{l}</li>)}
                        {isAdmin && <li><Link to="/admin/products" onClick={() => setMenuOpen(false)}>Products</Link></li>}
                        <li><Link to={chatPath} onClick={() => setMenuOpen(false)}><i className="fa-regular fa-message mr-2"></i>Chat</Link></li>
                        <li><button onClick={handleLogout} className="font-semibold">Logout</button></li>
                    </ul>
                </nav>
            )}
        </header>
    );
}
