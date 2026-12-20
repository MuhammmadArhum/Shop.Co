import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MainPic from "../assets/loginHero.png";

export default function Registration() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/Auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                alert("Registration successful! Please login.");
                navigate('/Login');
            } else {
                setError(data.message || "Registration failed.");
            }
        } catch (err) {
            setError("Network error. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen overflow-hidden">
            <img className='absolute inset-0 h-full w-full object-cover object-top animate-hero-image' src={MainPic} alt="Background" />
            <div className="relative flex min-h-screen flex-col px-4 sm:px-8 lg:px-16 pb-8">
                <h1 className="text-3xl sm:text-4xl font-black font-[integral CF] my-5 animate-fade-in-up">SHOP.CO</h1>
                <p className="text-3xl sm:text-5xl lg:text-6xl font-black font-[integral CF] my-3 animate-fade-in-up [animation-delay:120ms]">
                    JOIN SHOP.CO | <br />UNLOCK EXCLUSIVE <br />STYLE
                </p>

                <div className="my-5 animate-fade-in-up [animation-delay:240ms] bg-white/70 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg w-full max-w-[470px]">
                    <h2 className="text-2xl font-[integral CF] text-center mb-4">Register</h2>
                    
                    {error && <p className="animate-shake text-red-500 text-sm text-center mb-2">{error}</p>}

                    <form onSubmit={handleSubmit}>
                        <input 
                            name="username" 
                            type="text" 
                            className="border border-gray-400 my-2 w-full rounded-3xl pl-3 py-2" 
                            placeholder="UserName" 
                            onChange={handleChange}
                            required
                        />
                        <input 
                            name="email" 
                            type="email" 
                            className="border border-gray-400 my-2 w-full rounded-3xl pl-3 py-2" 
                            placeholder="Email Address" 
                            onChange={handleChange}
                            required
                        />
                        <input 
                            name="password" 
                            type="password" 
                            className="border border-gray-400 my-1 w-full rounded-3xl pl-3 py-2" 
                            placeholder="Password" 
                            onChange={handleChange}
                            required
                        />
                        
                        <button 
                            type="submit" 
                            disabled={loading}
                            className={`bg-black text-white my-4 w-full rounded-3xl py-2 ${loading ? 'opacity-50' : ''}`}
                        >
                            {loading ? "Registering..." : "Register"}
                        </button>
                    </form>

                    <div className="text-center">
                        <p>Already have an account? <Link to="/Login" className="underline font-bold">Login</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}