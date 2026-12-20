import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import "./project.css";
import MainPic from "../assets/loginHero.png";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Apne backend ka actual URL aur Port check karke match kar lein (e.g. 7051 ya 7123)
            const response = await axios.post('/api/Auth/login', {
                email: email,
                password: password
            });

            // Backend se tokens hasil karein
            const { accessToken, refreshToken } = response.data;

            // Tokens ko Browser Storage mein save karein
            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', refreshToken);

            // Successful login ke baad Home Page par redirect karein
            navigate('/');
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError('Login failed. Please check your credentials.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="relative min-h-screen overflow-hidden">
                <img className='absolute inset-0 h-full w-full object-cover object-top animate-hero-image' src={MainPic} alt="Login Hero" />
                <div className="relative flex min-h-screen flex-col px-4 sm:px-8 lg:px-16 pb-8">
                    <h1 className="text-3xl sm:text-4xl font-black font-[integral CF] my-5 animate-fade-in-up">SHOP.CO</h1>
                    <p className="text-3xl sm:text-5xl lg:text-6xl font-black font-[integral CF] my-5 animate-fade-in-up [animation-delay:120ms]">WELCOME TO<br /> SHOP.CO | FIND<br /> YOUR FIT</p>

                    <div className="my-5 animate-fade-in-up [animation-delay:240ms] bg-white/70 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg w-full max-w-[470px]">
                        <h2 className="text-2xl text-center text-black font-[integral CF] my-2">Login</h2>
                        <div>
                            <form onSubmit={handleLogin}>
                                {/* Error Message Display */}
                                {error && (
                                    <p className="animate-shake text-red-600 text-sm mb-2 font-medium">{error}</p>
                                )}

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="border border-gray-400 my-2 w-full rounded-3xl pl-3 py-2"
                                    placeholder="Email Address"
                                />

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="border border-gray-400 my-2 w-full rounded-3xl pl-3 py-2"
                                    placeholder="Password"
                                />

                                <Link to="/ForgotPassword" className="mt-2 mb-1 block text-right text-sm text-black hover:underline">
                                   Forgot Password
                                </Link>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-black text-white my-3 w-full rounded-3xl pl-3 py-2 disabled:bg-gray-400 cursor-pointer"
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                            </form>

                            <div className="my-0.5 flex justify-center flex-wrap">
                                <p>Don't have an account </p>
                                <Link to="/Register">
                                    <p className="ml-2 font-bold underline">Sign Up</p>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}