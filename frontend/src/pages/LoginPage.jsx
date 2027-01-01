import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

export default function LoginPage({ onNavigate, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || 'Invalid email or password.');
        setLoading(false);
        return;
      }

      // Login success! Save user info returned from FastAPI
      onLoginSuccess(data.user);
    } catch (err) {
      setError('Cannot connect to the server. Make sure the FastAPI backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FA] flex items-center justify-center p-4 font-sans">
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-8 w-full max-w-md shadow-sm">
        {/* Logo & Heading */}
        <div className="text-center mb-8">
          <h1 className="text-[26px] font-bold text-[#142D4E] tracking-tight">SAYORA</h1>
          <p className="text-[14px] text-[#64748B] mt-1">
            Sign in to continue to your dashboard
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-[8px] flex items-start gap-2.5 text-[13px] text-red-700">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[14px] font-medium text-[#1E293B] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="name@example.com"
                className="w-full h-[46px] pl-10 pr-4 text-[14px] text-[#1E293B] bg-white border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E] transition"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[14px] font-medium text-[#1E293B]">Password</label>
              <button
                type="button"
                className="text-[12px] text-[#0F766E] hover:underline font-medium"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••••••"
                className="w-full h-[46px] pl-10 pr-10 text-[14px] text-[#1E293B] bg-white border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E] transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#64748B] hover:text-[#1E293B] absolute right-3.5 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[46px] bg-[#0F766E] hover:bg-[#0d655e] disabled:opacity-60 text-white text-[14px] font-medium rounded-[8px] flex items-center justify-center gap-2 transition cursor-pointer"
          >
            {loading ? 'Signing in...' : 'Sign In'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <p className="text-center text-[14px] text-[#64748B] mt-6">
          Don't have an account?{' '}
          <button
            onClick={() => onNavigate('register')}
            className="text-[#0F766E] font-medium hover:underline"
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
}
