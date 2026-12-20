import React, { useState, useEffect } from 'react';
import { jwtDecode } from "jwt-decode";
import { authFetch } from '../utils/authClient';

const DEFAULT_AVATAR = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><rect width="150" height="150" fill="%23ddd"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="%23888">No Photo</text></svg>';

export default function ProfilePage() {
  const loadUser = () => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      setUserId(null);
      return;
    }

    try {
      const decoded = jwtDecode(token);

      

      setUserId(decoded.nameid);
    } catch (error) {
      console.error("Invalid token", error);
      setUserId(null);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);
  const [userId, setUserId] = useState(null); // Replace with your logged-in user's actual ID
  const [username, setUsername] = useState('JohnDoe');
  const [email, setEmail] = useState('johndoe@example.com');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(DEFAULT_AVATAR);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  // Load the user's existing profile (including any previously uploaded
  // picture) on mount, otherwise the page always resets to a blank avatar
  // after a reload even when the upload succeeded.
  useEffect(() => {
    const loadUser = async () => {
      if (!userId) return;
      try {
        const response = await fetch(`/api/users/${userId}`);
        if (!response.ok) return;
        const user = await response.json();
        if (user.username) setUsername(user.username);
        if (user.email) setEmail(user.email);
        if (user.profilePictureUrl) setAvatarPreview(user.profilePictureUrl);
      } catch (error) {
        console.error('Failed to load user profile:', error);
      }
    };
    loadUser();
  }, [userId]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setAvatarFile(selectedFile);
      setAvatarPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    const formData = new FormData();
    if (avatarFile) {
      formData.append('file', avatarFile); 
    }

    try {
      const response = await authFetch(`/api/users/${userId}/profile-picture`, {
        method: 'POST',
        body: formData,
      });

      // Check content-type before parsing as JSON
      const contentType = response.headers.get("content-type");
      let result = {};
      if (contentType && contentType.includes("application/json")) {
        result = await response.json();
      } else {
        result = { message: await response.text() };
      }

      if (response.ok) {
        setStatus('Profile picture uploaded successfully!');
        if (result.profilePictureUrl) {
          setAvatarPreview(result.profilePictureUrl);
        }
        setAvatarFile(null);
      } else {
        // ASP.NET's automatic model-validation errors come back as
        // { errors: { fieldName: ["message"] } } instead of { message }.
        let errorText = result.message;
        if (!errorText && result.errors) {
          errorText = Object.values(result.errors).flat().join(' ');
        }
        setStatus(`Error: ${errorText || 'Upload failed with status ' + response.status}`);
        console.error('Upload failed:', result);
      }
    } catch (error) {
      setStatus(error.message?.includes('log in') || error.message?.includes('Unauthorized') ? `Error: ${error.message}` : 'Network error. Could not connect to server.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F0F1] flex flex-col items-center justify-center px-5 py-10 font-sans">
      {/* SHOP.CO Branding Header */}
      <div className="mb-6 text-center animate-fade-in-up">
        <h1 className="text-[28px] font-black tracking-wide text-black mb-1.5">SHOP.CO</h1>
        <p className="text-[#555] text-[13px] m-0">Manage your account settings & profile</p>
      </div>

      {/* Profile Card Container */}
      <div className="w-full max-w-[460px] animate-fade-in-up [animation-delay:120ms] bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-[#E5E5E5] box-border">
        <h2 className="text-[20px] font-bold text-black mb-6 text-center">
          Profile Settings
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Avatar Preview & Upload */}
          <div className="flex flex-col items-center gap-3">
            <img 
              src={avatarPreview} 
              alt="Avatar Preview" 
              className="w-[100px] h-[100px] rounded-full object-cover border-2 border-[#E0E0E0] transition-transform duration-300 hover:scale-105" 
            />
            <label className="inline-block px-4 py-2 bg-[#F0F0F0] text-black rounded-[20px] text-[13px] font-semibold cursor-pointer">
              Choose Picture
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          {/* Name / Username Field */}
          <div>
            <label className="block text-[13px] font-semibold text-[#333] mb-1.5">
              Username
            </label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className="w-full px-4 py-3 rounded-[62px] border border-[#E0E0E0] bg-[#F0F0F5] text-[14px] outline-none box-border" 
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-[13px] font-semibold text-[#333] mb-1.5">
              Email Address
            </label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full px-4 py-3 rounded-[62px] border border-[#E0E0E0] bg-[#F0F0F5] text-[14px] outline-none box-border" 
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading} 
            className={`mt-2 py-[14px] bg-black text-white border-none rounded-[62px] text-[15px] font-semibold transition-all active:scale-[0.98] ${
              loading ? 'opacity-70 cursor-not-allowed' : 'opacity-100 cursor-pointer'
            }`}
          >
            {loading ? 'Uploading to R2...' : 'Upload Profile Picture'}
          </button>
        </form>

        {/* Status Message */}
        {status && (
          <div key={status} className={`animate-fade-in mt-4 p-3 rounded-[12px] text-[13px] text-center font-medium ${
            status.startsWith('Error') || status.startsWith('Network')
              ? 'bg-[#FEE2E2] text-[#991B1B]'
              : 'bg-[#DCFCE7] text-[#166534]'
          }`}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
}