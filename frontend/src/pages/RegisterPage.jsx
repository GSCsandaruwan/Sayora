import React, { useState } from 'react';
import {
  User,
  Mail,
  Lock,
  Phone,
  UserPlus,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

export default function RegisterPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const passwordChecks = [
    { label: 'At least 8 characters', valid: formData.password.length >= 8 },
    { label: 'One uppercase letter (A-Z)', valid: /[A-Z]/.test(formData.password) },
    { label: 'One lowercase letter (a-z)', valid: /[a-z]/.test(formData.password) },
    { label: 'One number (0-9)', valid: /\d/.test(formData.password) },
    {
      label: 'One special character (!@#$%^&*)',
      valid: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(formData.password),
    },
  ];
  const isPasswordStrong = passwordChecks.every((rule) => rule.valid);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }

    const cleanedPhone = formData.phone.trim();
    if (cleanedPhone && !/^\d{10}$/.test(cleanedPhone)) {
      setError('Phone number must contain exactly 10 digits (e.g., 0771234567).');
      return;
    }

    if (!isPasswordStrong) {
      setError('Please meet all password requirements before registering.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: cleanedPhone,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || 'Registration failed. Please check your details.');
        setLoading(false);
        return;
      }

      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => {
        onNavigate('login');
      }, 1500);
    } catch (err) {
      setError('Cannot connect to the server. Make sure FastAPI backend and MySQL are running.');
    } finally {
      setLoading(false);
    }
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

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-[8px] flex items-start gap-2.5 text-[13px] text-red-700">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-[8px] flex items-start gap-2.5 text-[13px] text-[#16A34A]">
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{success}</span>
          </div>
        )}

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
                value={formData.fullName}
                placeholder="Enter your full name"
                onChange={(e) => handleChange('fullName', e.target.value)}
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
                value={formData.email}
                placeholder="name@example.com"
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full h-[46px] pl-10 pr-4 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#1E293B] mb-1.5">
              Phone Number <span className="text-[12px] text-[#64748B] font-normal">(optional, 10 digits)</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                maxLength={10}
                value={formData.phone}
                placeholder="0771234567"
                onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, ''))}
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
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                placeholder="Create a strong password"
                onChange={(e) => handleChange('password', e.target.value)}
                className="w-full h-[46px] pl-10 pr-10 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#64748B] hover:text-[#1E293B] absolute right-3.5 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {formData.password && (
              <div className="mt-2.5 p-2.5 bg-[#F5F8FA] border border-[#E2E8F0] rounded-[8px] space-y-1">
                {passwordChecks.map((rule, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-1.5 text-[12px] ${
                      rule.valid ? 'text-[#16A34A]' : 'text-[#64748B]'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        rule.valid ? 'text-[#16A34A]' : 'text-[#CBD5E1]'
                      }`}
                    />
                    <span>{rule.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#1E293B] mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showConfirm ? 'text' : 'password'}
                required
                value={formData.confirmPassword}
                placeholder="Confirm your password"
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                className="w-full h-[46px] pl-10 pr-10 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="text-[#64748B] hover:text-[#1E293B] absolute right-3.5 top-1/2 -translate-y-1/2"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[46px] bg-[#0F766E] hover:bg-[#0d655e] disabled:opacity-60 text-white text-[14px] font-medium rounded-[8px] flex items-center justify-center gap-2 transition cursor-pointer mt-2"
          >
            <UserPlus className="w-4 h-4" /> {loading ? 'Creating Account...' : 'Register'}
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
