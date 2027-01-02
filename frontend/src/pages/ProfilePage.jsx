import React, { useEffect, useState } from 'react';
import { User, Mail, Shield, Calendar, Edit3, Check, X, Award, AlertCircle } from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// [ADDED] Helper function to capitalize each word in the user's name
function formatName(name = 'User') {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export default function ProfilePage({ user = { name: 'Sayora', email: 'chathunithennakoon1008@gmail.com' } }) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user.name || 'Sayora',
    email: user.email || 'chathunithennakoon1008@gmail.com',
    // [CHANGED] Updated SLSL to ASL
    role: user.role ? user.role.replace(/SLSL/g, 'ASL') : 'ASL Learner & User',
    phone: user.phone || '',
    // [CHANGED] Updated Sri Lankan Sign Language to American Sign Language
    bio: user.bio
      ? user.bio.replace(/Sri Lankan Sign Language/g, 'American Sign Language').replace(/SLSL/g, 'ASL')
      : 'Using SAYORA to bridge American Sign Language communication in real time.',
    member_since: user.member_since || 'December 2026',
  });
  const [draft, setDraft] = useState(profile);
  const [savedMsg, setSavedMsg] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load latest profile from FastAPI + MySQL
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.email) return;
      try {
        const res = await fetch(`${API_BASE_URL}/profile/${encodeURIComponent(user.email)}`);
        if (!res.ok) return;
        const data = await res.json();
        if (data.user) {
          // [CHANGED] Ensure any legacy SLSL text from the database displays as ASL
          const normalizedUser = {
            ...data.user,
            role: data.user.role ? data.user.role.replace(/SLSL/g, 'ASL') : 'ASL Learner & User',
            bio: data.user.bio
              ? data.user.bio.replace(/Sri Lankan Sign Language/g, 'American Sign Language').replace(/SLSL/g, 'ASL')
              : 'Using SAYORA to bridge American Sign Language communication in real time.',
          };
          setProfile(normalizedUser);
          setDraft(normalizedUser);
        }
      } catch (err) {
        console.error('Failed to load profile:', err);
      }
    };
    fetchProfile();
  }, [user?.email]);

  const handleSave = async () => {
    setError('');
    setSavedMsg(false);

    // Quick frontend validation before calling backend
    if (draft.name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }

    const cleanedPhone = (draft.phone || '').replace(/\s|-/g, '');
    if (cleanedPhone && !/^\d{10}$/.test(cleanedPhone)) {
      setError('Phone number must contain exactly 10 digits (e.g., 0771234567).');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/profile/${encodeURIComponent(profile.email)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: draft.name.trim(),
          email: draft.email.trim(),
          phone: cleanedPhone,
          bio: draft.bio || '',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || 'Failed to update profile.');
        setLoading(false);
        return;
      }

      setProfile(data.user);
      setDraft(data.user);
      setIsEditing(false);
      setSavedMsg(true);
      setTimeout(() => setSavedMsg(false), 3000);
    } catch (err) {
      setError('Cannot connect to the server. Make sure FastAPI backend and MySQL are running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setDraft(profile);
    setError('');
    setIsEditing(false);
  };

  const stats = [
    { label: 'Total Translations', value: '1,428' },
    { label: 'Accuracy Rate', value: '98.4%' },
    { label: 'Lessons Completed', value: '12' },
    { label: 'Current Streak', value: '5 Days' },
  ];

  return (
    <div className="space-y-6 w-full">
      {savedMsg && (
        <div className="bg-green-50 border border-green-200 text-[#16A34A] px-4 py-3 rounded-[8px] text-[14px] font-medium flex items-center gap-2">
          <Check className="w-4 h-4" /> Profile updated successfully!
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-[8px] text-[14px] font-medium flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Profile Header Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#142D4E] text-white flex items-center justify-center text-[24px] font-bold shrink-0">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            {/* [CHANGED] Capitalized user name */}
            <h2 className="text-[20px] font-bold text-[#142D4E]">{formatName(profile.name)}</h2>
            <p className="text-[14px] text-[#64748B] break-all">{profile.email}</p>
            <span className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 bg-[#F5F8FA] border border-[#E2E8F0] rounded-full text-[12px] font-medium text-[#0F766E]">
              <Award className="w-3.5 h-3.5" /> {profile.role}
            </span>
          </div>
        </div>

        {!isEditing ? (
          <button
            onClick={() => {
              setDraft(profile);
              setError('');
              setIsEditing(true);
            }}
            className="h-[40px] px-4 bg-[#0F766E] hover:bg-[#0d655e] text-white text-[13px] font-medium rounded-[8px] flex items-center gap-2 transition cursor-pointer"
          >
            <Edit3 className="w-4 h-4" /> Edit Profile
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCancel}
              disabled={loading}
              className="h-[40px] px-4 bg-white border border-[#E2E8F0] hover:bg-[#F5F8FA] text-[#1E293B] text-[13px] font-medium rounded-[8px] flex items-center gap-1.5 transition cursor-pointer disabled:opacity-60"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="h-[40px] px-4 bg-[#0F766E] hover:bg-[#0d655e] text-white text-[13px] font-medium rounded-[8px] flex items-center gap-1.5 transition cursor-pointer disabled:opacity-60"
            >
              <Check className="w-4 h-4" /> {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item, idx) => (
          <div key={idx} className="bg-white border border-[#E2E8F0] rounded-[12px] p-4">
            <p className="text-[12px] text-[#64748B] font-medium">{item.label}</p>
            <p className="text-[22px] font-bold text-[#142D4E] mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Personal Information */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5 sm:p-6">
        <h3 className="text-[16px] font-semibold text-[#142D4E] mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">Full Name</label>
            {isEditing ? (
              <input
                type="text"
                value={draft.name}
                onChange={(e) => {
                  setDraft({ ...draft, name: e.target.value });
                  if (error) setError('');
                }}
                className="w-full h-[42px] px-3 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            ) : (
              <div className="flex items-center gap-2 text-[14px] text-[#1E293B] h-[42px] px-3 bg-[#F5F8FA] rounded-[8px]">
                <User className="w-4 h-4 text-[#64748B]" /> {formatName(profile.name)}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">Email Address</label>
            {isEditing ? (
              <input
                type="email"
                value={draft.email}
                onChange={(e) => {
                  setDraft({ ...draft, email: e.target.value });
                  if (error) setError('');
                }}
                className="w-full h-[42px] px-3 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            ) : (
              <div className="flex items-center gap-2 text-[14px] text-[#1E293B] h-[42px] px-3 bg-[#F5F8FA] rounded-[8px] overflow-x-auto">
                <Mail className="w-4 h-4 text-[#64748B] shrink-0" /> {profile.email}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">
              Phone Number (10 digits)
            </label>
            {isEditing ? (
              <input
                type="text"
                maxLength={10}
                placeholder="0771234567"
                value={draft.phone}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, '');
                  setDraft({ ...draft, phone: digitsOnly });
                  if (error) setError('');
                }}
                className="w-full h-[42px] px-3 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            ) : (
              <div className="flex items-center gap-2 text-[14px] text-[#1E293B] h-[42px] px-3 bg-[#F5F8FA] rounded-[8px]">
                <Shield className="w-4 h-4 text-[#64748B]" /> {profile.phone || 'Not added'}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">Member Since</label>
            <div className="flex items-center gap-2 text-[14px] text-[#1E293B] h-[42px] px-3 bg-[#F5F8FA] rounded-[8px]">
              <Calendar className="w-4 h-4 text-[#64748B]" /> {profile.member_since || 'December 2026'}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">Bio</label>
            {isEditing ? (
              <textarea
                rows={3}
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                className="w-full p-3 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            ) : (
              <div className="text-[14px] text-[#1E293B] p-3 bg-[#F5F8FA] rounded-[8px] leading-relaxed">
                {profile.bio}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
