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
            <div className="fixed inset-0 overflow-hidden">
                <img className='h-full w-full object-cover object-top' src={MainPic} alt="Login Hero" />
                <div className="absolute inset-0 flex flex-col ">
                    <h1 className="text-4xl font-black font-[integral CF] my-5 mx-16">SHOP.CO</h1>
                    <p className="text-6xl font-black font-[integral CF] my-5 mx-16">WELCOME TO<br /> SHOP.CO | FIND<br /> YOUR FIT</p>

                    <div className="mx-16 my-5 bg-white/70 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg w-117.5 h-90">
                        <h2 className="text-2xl mx-auto items-center text-black font-[integral CF] ml-45 my-2">Login</h2>
                        <div>
                            <form onSubmit={handleLogin}>
                                {/* Error Message Display */}
                                {error && (
                                    <p className="text-red-600 text-sm ml-4.5 mb-2 font-medium">{error}</p>
                                )}

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="border border-gray-400 my-2 ml-4.5 rounded-3xl pl-3 py-2 w-95"
                                    placeholder="Email Address"
                                />

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="border border-gray-400 my-2 ml-4.5 rounded-3xl pl-3 py-2 w-95"
                                    placeholder="Password"
                                />

                                <Link to="/ForgotPassword" className="ml-69 mt-2 block text-sm text-black hover:underline">
                                   Forgot Password
                                </Link>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-black text-white my-3 ml-4 rounded-3xl pl-3 py-2 w-95 disabled:bg-gray-400 cursor-pointer"
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                            </form>

                            <div className="my-0.5 ml-22 flex">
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