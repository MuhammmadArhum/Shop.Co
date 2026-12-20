import "./project.css";
import Homearrow from "../assets/Homearrow.svg";
import Trash from "../assets/Trash.svg";
import Sticker from "../assets/StickerPa.svg";
import axios from 'axios';
import { useState, useEffect } from 'react';



export default function Cart() {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [removingId, setRemovingId] = useState(null);
    const [error, setError] = useState('');

    const token = localStorage.getItem('accessToken');

    // Helper: JWT Access Token se User ID extract karne ke liye
    const getUserIdFromToken = (token) => {
        if (!token) return null;
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] || payload.nameid || payload.sub;
        } catch {
            return null;
        }
    };

    const userId = getUserIdFromToken(token);

    // 1. Fetch Cart Data from API
    const fetchCart = async () => {
        if (!userId) {
            setError('Please login to view your cart.');
            setLoading(false);
            return;
        }

        try {
            const response = await axios.get(`/api/Cart/user/${userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCart(response.data);
        } catch (err) {
            console.error('Failed to load cart', err);
            setError('Failed to fetch cart items.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // 2. Quantity Increase / Decrease Handler
    const handleUpdateQuantity = async (cartItemId, newQuantity) => {
        if (newQuantity <= 0) {
            handleRemoveItem(cartItemId);
            return;
        }

        try {
            // Optimistic UI update
            setCart(prev => ({
                ...prev,
                cartItems: prev.cartItems.map(item =>
                    item.id === cartItemId ? { ...item, quantity: newQuantity } : item
                )
            }));

            await axios.put(
                `/api/Cart/items/${cartItemId}`,
                { quantity: newQuantity },
                { headers: { Authorization: `Bearer ${token}` } }
            );
        } catch (err) {
            console.error('Failed to update quantity', err);
            fetchCart(); // Rollback on failure
        }
    };

    // 3. Remove Item Handler
    const handleRemoveItem = async (cartItemId) => {
        // Pehle item left-slide + fade out hota hai, phir state se delete
        setRemovingId(cartItemId);
        await new Promise((resolve) => setTimeout(resolve, 300));
        try {
            setCart(prev => ({
                ...prev,
                cartItems: prev.cartItems.filter(item => item.id !== cartItemId)
            }));
            setRemovingId(null);

            await axios.delete(`/api/Cart/remove/${cartItemId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
        } catch (err) {
            console.error('Failed to remove item', err);
            setRemovingId(null);
            fetchCart();
        }
    };

    if (loading) return (
        <div className="px-4 sm:px-8 lg:px-[8%] my-10" aria-label="Loading cart">
            <div className="animate-shimmer rounded-xl h-10 w-64 mb-8" />
            <div className="flex flex-col lg:flex-row gap-5">
                <div className="w-full lg:w-[58%] space-y-4">
                    {[0, 1, 2].map(i => <div key={i} className="animate-shimmer rounded-3xl h-32" />)}
                </div>
                <div className="animate-shimmer rounded-4xl h-80 w-full" />
            </div>
        </div>
    );
    if (error) return <p className="p-10 text-center text-red-500">{error}</p>;

    const cartItems = cart?.cartItems || [];

    // Order Calculations
    const subtotal = cartItems.reduce((acc, item) => acc + ((item.product?.price || 0) * item.quantity), 0);
    const discount = subtotal * 0.20; // 20% discount
    const deliveryFee = subtotal > 0 ? 15 : 0;
    const total = subtotal - discount + deliveryFee;

    return (
        <div>
            <hr className="w-[calc(100%-2rem)] max-w-310 mx-auto border-t border-gray-300" />
            <div className="px-4 sm:px-8 lg:px-[8%] my-6 lg:my-10 flex">
                <div className="flex gap-1.5">
                    <p className="font-[Satoshi] text-black/60">Home</p>
                    <img src={Homearrow} alt="arrow" className="w-4 h-4 pt-2" />
                    <div>
                        <p className="font-[Satoshi] text-black">Cart</p>
                    </div>
                </div>
            </div>

            <div className="px-4 sm:px-8 lg:px-[8%]">
                <p className="font-[integral CF] font-black text-[28px] sm:text-[40px]">YOUR CART</p>
            </div>

            <div className="px-4 sm:px-8 lg:px-[8%] my-6 flex flex-col lg:flex-row gap-5 max-w-[1440px] mx-auto">
                {/* Cart Items List */}
                <div className="w-full lg:w-[58%] border border-gray-300 rounded-4xl p-2 sm:p-4">
                    {cartItems.length === 0 ? (
                        <p className="p-10 text-center text-gray-500">Your cart is empty.</p>
                    ) : (
                        cartItems.map((item, idx) => (
                            <div
                                key={item.id}
                                style={{ animationDelay: `${idx * 60}ms` }}
                                className={`group my-3 p-3 sm:p-4 border-b border-gray-200 last:border-none flex gap-3 sm:gap-6 items-center animate-fade-in-up transition-all duration-300 ease-in-out ${removingId === item.id ? 'opacity-0 -translate-x-4 scale-[0.98]' : ''}`}
                            >
                                <div className="w-20 h-20 sm:w-30 sm:h-30 shrink-0 rounded-3xl flex justify-center items-center bg-[#F0F0F0] overflow-hidden">
                                    <img
                                        className="object-contain w-[85%] h-[85%] transition-transform duration-500 group-hover:scale-105"
                                        src={item.product?.imageUrl || item.product?.image || "#"}
                                        alt={item.product?.name || "Product Image"}
                                    />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="font-[Satoshi] font-black truncate text-base sm:text-lg">
                                        <p>{item.product?.name || 'Product'}</p>
                                    </div>
                                    <div className="font-[Satoshi] my-2 text-sm">
                                        <div className="flex">
                                            <p>Size:</p>
                                            <p className="text-black/60 mx-2">Large</p>
                                        </div>
                                        <div className="flex">
                                            <p>Color:</p>
                                            <p className="text-black/60 mx-2">White</p>
                                        </div>
                                    </div>

                                    <div className="font-[Satoshi] font-black text-xl mt-2">
                                        ${item.product?.price}
                                    </div>
                                </div>

                                <div className="flex flex-col justify-between items-end gap-3 self-stretch">
                                    <button onClick={() => handleRemoveItem(item.id)} className="cursor-pointer transition-transform hover:scale-110 active:scale-90">
                                        <img src={Trash} alt="Delete" className="w-5 h-5" />
                                    </button>

                                    <div className="bg-[#F0F0F0] rounded-4xl px-3 sm:px-4 py-2 flex items-center gap-3 sm:gap-4">
                                        <button
                                            className="text-2xl font-bold cursor-pointer transition-transform active:scale-90"
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                        >
                                            -
                                        </button>
                                        <p className="font-bold">{item.quantity}</p>
                                        <button
                                            className="text-xl font-bold cursor-pointer transition-transform active:scale-90"
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Order Summary */}
                <div className="border border-gray-300 w-full lg:w-[42%] h-fit p-4 sm:p-6 rounded-4xl animate-fade-in-up [animation-delay:150ms]">
                    <p className="font-[Satoshi] font-bold text-[24px]">Order Summary</p>

                    <div className="mt-6 space-y-4">
                        <div className="flex justify-between">
                            <p className="font-[Satoshi] text-black/60">Subtotal</p>
                            <p className="font-[Satoshi] font-bold">${subtotal.toFixed(2)}</p>
                        </div>
                        <div className="flex justify-between">
                            <p className="font-[Satoshi] text-black/60">Discount (-20%)</p>
                            <p className="font-[Satoshi] font-bold text-red-500">-${discount.toFixed(2)}</p>
                        </div>
                        <div className="flex justify-between">
                            <p className="font-[Satoshi] text-black/60">Delivery Fees</p>
                            <p className="font-[Satoshi] font-bold">${deliveryFee.toFixed(2)}</p>
                        </div>

                        <hr className="text-gray-300 my-4" />

                        <div className="flex justify-between">
                            <p className="font-[Satoshi] font-bold text-lg">Total</p>
                            <p className="font-[Satoshi] font-bold text-2xl">${total.toFixed(2)}</p>
                        </div>
                    </div>

                    <div className="mt-8 flex gap-3">
                        <div className="bg-[#F0F0F0] flex-1 h-12 rounded-4xl px-4 flex items-center">
                            <img src={Sticker} className="w-5 h-5 mr-2" alt="Promo" />
                            <input type="text" placeholder="Add promo code" className="bg-transparent outline-none w-full text-sm" />
                        </div>
                        <button className="bg-black text-white px-6 py-3 rounded-4xl font-[Satoshi] font-bold cursor-pointer">
                            Apply
                        </button>
                    </div>

                    <button className="group w-full bg-black text-white py-4 rounded-4xl mt-5 font-[Satoshi] font-bold cursor-pointer hover:bg-gray-800 transition-all active:scale-[0.98]">
                        Go to Checkout <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                    </button>
                </div>
            </div>
        </div>
    );
}