import "./project.css"
import img from "../assets/Cart.svg"
import img1 from "../assets/Profile.svg"
import { Link, useNavigate } from "react-router-dom"
import { getCurrentUserRole } from "../utils/authClient"

export default function Navbar() {
    const navigate = useNavigate();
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

    return (
        <div>
            <div className="h-[88px] flex flex-nowrap gap-x-[40px]">
                <Link to={`/`}>
                    <p className="font-black text-2xl font-['integral CF'] h-[22px] w-[160px] ml-[127px] my-[22px]">SHOP.CO</p>
                </Link>
                
                <nav className="my-[26px] gap-x-[40px]">
                    <ul className="flex flex-nowrap gap-x-[22px]">
                        <li>Shop</li>
                        <li>On Sale</li>
                        <li>New Arrivals</li>
                        <li>Brands</li>
                    </ul>
                </nav>

                <div className="my-[15px] border-none bg-[#F0F0F0] w-[577px] h-[48px] rounded-[62px] pt-[13px] pl-[10px]">
                    <i className="fa-solid fa-magnifying-glass pr-[24px]"></i>
                    <input className="bg-transparent" type="text" placeholder="Search for Product" />
                </div>

                <div className="flex flex-nowrap gap-[12px] items-center">
                    <Link to={`/Cart`}>
                        <img className="w-[24px] h-[26px]" src={img} alt="Cart" />
                    </Link>
                    <Link to={`/Profile`}>
                    <img className="w-[24px] h-[26px]" src={img1} alt="Profile" />
                    </Link>
                    {isAdmin && (
                        <Link to={`/admin/products`} className="text-sm font-semibold">Products</Link>
                    )}
                    {isAdmin ? (
                        <Link to={`/admin/chat`}>
                           <i class="fa-regular fa-message"></i>
                        </Link>
                    ) : (
                        <Link to={`/chat`}>
                           <i class="fa-regular fa-message"></i>
                        </Link>
                    )}
                    {/* Logout Button */}
                    <button 
                        onClick={handleLogout}
                        className="flex items-center gap-2 hover:opacity-75 transition-opacity"
                    >
                        <p className="font-[integral CF] text-black">Logout</p>
                        
                    </button>
                </div>
            </div>
        </div>
    );
}