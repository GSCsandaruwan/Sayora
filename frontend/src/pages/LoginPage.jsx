import React, { useState } from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export default function LoginPage({ onNavigate, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: FastAPI backend /login endpoint එකට connect කරන්න
    onLoginSuccess({ name: 'Chathuni', email });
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
                onChange={(e) => setEmail(e.target.value)}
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
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-[46px] pl-10 pr-4 text-[14px] text-[#1E293B] bg-white border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-[46px] bg-[#0F766E] hover:bg-[#0d655e] text-white text-[14px] font-medium rounded-[8px] flex items-center justify-center gap-2 transition cursor-pointer"
          >
            Sign In <ArrowRight className="w-4 h-4" />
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
