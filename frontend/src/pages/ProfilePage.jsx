import React, { useState } from 'react';
import { User, Mail, Shield, Calendar, Edit3, Check, X, Award } from 'lucide-react';

export default function ProfilePage({ user = { name: 'Sayora', email: 'sayora@example.com' } }) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user.name || 'Sayora',
    email: user.email || 'sayora@example.com',
    role: 'SLSL Learner & User',
    phone: '+94 77 123 4567',
    bio: 'Using SAYORA to bridge Sri Lankan Sign Language communication in real time.',
  });
  const [draft, setDraft] = useState(profile);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSave = () => {
    setProfile(draft);
    setIsEditing(false);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  const handleCancel = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  const stats = [
    { label: 'Total Translations', value: '1,428' },
    { label: 'Accuracy Rate', value: '98.4%' },
    { label: 'Lessons Completed', value: '12' },
    { label: 'Current Streak', value: '5 Days' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      {savedMsg && (
        <div className="bg-green-50 border border-green-200 text-[#16A34A] px-4 py-3 rounded-[8px] text-[14px] font-medium flex items-center gap-2">
          <Check className="w-4 h-4" /> Profile updated successfully!
        </div>
      )}

      {/* Profile Header Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#142D4E] text-white flex items-center justify-center text-[24px] font-bold shrink-0">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-[20px] font-bold text-[#142D4E]">{profile.name}</h2>
            <p className="text-[14px] text-[#64748B]">{profile.email}</p>
            <span className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 bg-[#F5F8FA] border border-[#E2E8F0] rounded-full text-[12px] font-medium text-[#0F766E]">
              <Award className="w-3.5 h-3.5" /> {profile.role}
            </span>
          </div>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="h-[40px] px-4 bg-[#0F766E] hover:bg-[#0d655e] text-white text-[13px] font-medium rounded-[8px] flex items-center gap-2 transition cursor-pointer"
          >
            <Edit3 className="w-4 h-4" /> Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCancel}
              className="h-[40px] px-4 bg-white border border-[#E2E8F0] hover:bg-[#F5F8FA] text-[#1E293B] text-[13px] font-medium rounded-[8px] flex items-center gap-1.5 transition cursor-pointer"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
            <button
              onClick={handleSave}
              className="h-[40px] px-4 bg-[#0F766E] hover:bg-[#0d655e] text-white text-[13px] font-medium rounded-[8px] flex items-center gap-1.5 transition cursor-pointer"
            >
              <Check className="w-4 h-4" /> Save Changes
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
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-6">
        <h3 className="text-[16px] font-semibold text-[#142D4E] mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">Full Name</label>
            {isEditing ? (
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full h-[42px] px-3 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            ) : (
              <div className="flex items-center gap-2 text-[14px] text-[#1E293B] h-[42px] px-3 bg-[#F5F8FA] rounded-[8px]">
                <User className="w-4 h-4 text-[#64748B]" /> {profile.name}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">Email Address</label>
            {isEditing ? (
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full h-[42px] px-3 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            ) : (
              <div className="flex items-center gap-2 text-[14px] text-[#1E293B] h-[42px] px-3 bg-[#F5F8FA] rounded-[8px]">
                <Mail className="w-4 h-4 text-[#64748B]" /> {profile.email}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">Phone Number</label>
            {isEditing ? (
              <input
                type="text"
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                className="w-full h-[42px] px-3 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
              />
            ) : (
              <div className="flex items-center gap-2 text-[14px] text-[#1E293B] h-[42px] px-3 bg-[#F5F8FA] rounded-[8px]">
                <Shield className="w-4 h-4 text-[#64748B]" /> {profile.phone}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">Member Since</label>
            <div className="flex items-center gap-2 text-[14px] text-[#1E293B] h-[42px] px-3 bg-[#F5F8FA] rounded-[8px]">
              <Calendar className="w-4 h-4 text-[#64748B]" /> December 2026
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
