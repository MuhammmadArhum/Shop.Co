import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import "./project.css";
import MainPic from "../assets/loginHero.png";

export default function VerifyOtp() {
    const location = useLocation();
    const navigate = useNavigate();
    const [email] = useState(location.state?.email || '');
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleVerify = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            const response = await axios.post('/api/Auth/verify-otp', { email, otp });
            setMessage(response.data.message || 'OTP verified successfully.');
            setTimeout(() => {
                navigate('/reset-password', { state: { email, otp } });
            }, 1000);
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError('Invalid or expired OTP.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen overflow-hidden">
            <img className='absolute inset-0 h-full w-full object-cover object-top animate-hero-image' src={MainPic} alt="Hero" />
            <div className="relative flex min-h-screen flex-col px-4 sm:px-8 lg:px-16 pb-8">
                <h1 className="text-3xl sm:text-4xl font-black font-[integral CF] my-5 animate-fade-in-up">SHOP.CO</h1>
                <p className="text-3xl sm:text-5xl lg:text-6xl font-black font-[integral CF] my-5 animate-fade-in-up [animation-delay:120ms]">WELCOME TO<br /> SHOP.CO | FIND<br /> YOUR FIT</p>

                <div className="my-5 animate-fade-in-up [animation-delay:240ms] bg-white/70 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg w-full max-w-[470px]">
                    <h2 className="text-2xl text-black font-[integral CF] text-center my-2">Verify OTP</h2>
                    <form onSubmit={handleVerify}>
                        {error && <p className="animate-shake text-red-600 text-sm mb-2 font-medium">{error}</p>}
                        {message && <p className="animate-fade-in text-green-600 text-sm mb-2 font-medium">{message}</p>}

                        <p className="text-xs text-gray-700 mb-2">Code sent to: <b>{email || 'your email'}</b></p>

                        <input
                            type="text"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                            maxLength={6}
                            className="border border-gray-400 my-2 w-full rounded-3xl pl-3 py-2 tracking-widest text-center font-bold text-lg"
                            placeholder="Enter 6-digit OTP"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-black text-white my-3 w-full rounded-3xl pl-3 py-2 disabled:bg-gray-400 cursor-pointer"
                        >
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </button>
                    </form>
                    <div className="my-2 text-center">
                        <Link to="/forgot-password" className="text-sm font-bold underline">Resend / Change Email</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}