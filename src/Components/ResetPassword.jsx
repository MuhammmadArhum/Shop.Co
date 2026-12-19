import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import "./project.css";
import MainPic from "../assets/loginHero.png";

export default function ResetPassword() {
    const location = useLocation();
    const navigate = useNavigate();
    const [email] = useState(location.state?.email || '');
    const [otp] = useState(location.state?.otp || '');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleReset = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post('/api/Auth/reset-password', {
                email,
                otp,
                password
            });
            setMessage(response.data.message || 'Password reset successfully.');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError('Failed to reset password. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 overflow-hidden">
            <img className='h-full w-full object-cover object-top' src={MainPic} alt="Hero" />
            <div className="absolute inset-0 flex flex-col">
                <h1 className="text-4xl font-black font-[integral CF] my-5 mx-16">SHOP.CO</h1>
                <p className="text-6xl font-black font-[integral CF] my-5 mx-16">WELCOME TO<br /> SHOP.CO | FIND<br /> YOUR FIT</p>

                <div className="mx-16 my-5 bg-white/70 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg w-117.5 h-95">
                    <h2 className="text-2xl text-black font-[integral CF] text-center my-2">Reset Password</h2>
                    <form onSubmit={handleReset}>
                        {error && <p className="text-red-600 text-sm ml-4.5 mb-2 font-medium">{error}</p>}
                        {message && <p className="text-green-600 text-sm ml-4.5 mb-2 font-medium">{message}</p>}

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="border border-gray-400 my-2 ml-4.5 rounded-3xl pl-3 py-2 w-95"
                            placeholder="New Password"
                        />

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="border border-gray-400 my-2 ml-4.5 rounded-3xl pl-3 py-2 w-95"
                            placeholder="Confirm New Password"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-black text-white my-3 ml-4.5 rounded-3xl pl-3 py-2 w-95 disabled:bg-gray-400 cursor-pointer"
                        >
                            {loading ? 'Resetting...' : 'Reset Password'}
                        </button>
                    </form>
                    <div className="my-2 text-center">
                        <Link to="/login" className="text-sm font-bold underline">Back to Login</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}