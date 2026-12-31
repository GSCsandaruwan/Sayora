import React, { useState } from 'react';
import { User, Mail, Lock, UserPlus } from 'lucide-react';

export default function RegisterPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    // TODO: FastAPI backend /register endpoint එකට connect කරන්න
    alert('Registration successful! Please login.');
    onNavigate('login');
  };

  return (
    <div className="min-h-screen bg-[#F5F8FA] flex items-center justify-center p-4 font-sans">
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-8 w-full max-w-md shadow-sm">
        <div className="text-center mb-6">
          <h1 className="text-[26px] font-bold text-[#142D4E] tracking-tight">SAYORA</h1>
          <p className="text-[14px] text-[#64748B] mt-1">
            Create your account to start translating
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[14px] font-medium text-[#1E293B] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="Enter your full name"
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full h-[46px] pl-10 pr-4 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#1E293B] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="name@example.com"
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full h-[46px] pl-10 pr-4 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#1E293B] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="Create a password"
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full h-[46px] pl-10 pr-4 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#1E293B] mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="Confirm your password"
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full h-[46px] pl-10 pr-4 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-[46px] bg-[#0F766E] hover:bg-[#0d655e] text-white text-[14px] font-medium rounded-[8px] flex items-center justify-center gap-2 transition cursor-pointer mt-2"
          >
            <UserPlus className="w-4 h-4" /> Register
          </button>
        </form>

        <p className="text-center text-[14px] text-[#64748B] mt-6">
          Already have an account?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-[#0F766E] font-medium hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
