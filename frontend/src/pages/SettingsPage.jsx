import React, { useEffect, useState } from 'react';
import {
  Globe,
  Bell,
  Camera,
  Lock,
  Check,
  Save,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

export default function SettingsPage({ user = { email: 'chathunithennakoon1008@gmail.com' } }) {
  const [settings, setSettings] = useState({
    outputLanguage: 'English',
    signStandard: 'SLSL (Sri Lankan Sign Language)',
    autoStartCamera: false,
    highContrastText: false,
    soundEffects: true,
    notifications: true,
    saveHistory: true,
  });

  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirmPass: '',
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [savedBanner, setSavedBanner] = useState('');
  const [error, setError] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);
  const [updatingPass, setUpdatingPass] = useState(false);

  const userEmail = user?.email || 'chathunithennakoon1008@gmail.com';

  // Load saved settings from FastAPI + MySQL
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/settings/${encodeURIComponent(userEmail)}`);
        if (!res.ok) return;
        const data = await res.json();
        if (data.settings) {
          setSettings({
            outputLanguage: data.settings.outputLanguage || 'English',
            signStandard: data.settings.signStandard || 'SLSL (Sri Lankan Sign Language)',
            autoStartCamera: Boolean(data.settings.autoStartCamera),
            highContrastText: Boolean(data.settings.highContrastText),
            soundEffects: Boolean(data.settings.soundEffects),
            notifications: Boolean(data.settings.notifications),
            saveHistory: Boolean(data.settings.saveHistory),
          });
        }
      } catch (err) {
        console.error('Failed to load settings:', err);
      }
    };
    fetchSettings();
  }, [userEmail]);

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const showSuccess = (msg) => {
    setError('');
    setSavedBanner(msg);
    setTimeout(() => setSavedBanner(''), 3000);
  };

  const handleSaveSettings = async () => {
    setError('');
    setSavingSettings(true);
    try {
      const response = await fetch(`${API_BASE_URL}/settings/${encodeURIComponent(userEmail)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || 'Failed to save settings.');
        return;
      }

      showSuccess('Settings saved successfully!');
    } catch (err) {
      setError('Cannot connect to the server. Make sure FastAPI backend and MySQL are running.');
    } finally {
      setSavingSettings(false);
    }
  };

  // Password strength checklist matching FastAPI backend
  const passwordChecks = [
    { label: 'At least 8 characters', valid: passwords.newPass.length >= 8 },
    { label: 'One uppercase letter (A-Z)', valid: /[A-Z]/.test(passwords.newPass) },
    { label: 'One lowercase letter (a-z)', valid: /[a-z]/.test(passwords.newPass) },
    { label: 'One number (0-9)', valid: /\d/.test(passwords.newPass) },
    {
      label: 'One special character (!@#$%^&*)',
      valid: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(passwords.newPass),
    },
  ];
  const isNewPassStrong = passwordChecks.every((rule) => rule.valid);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    setSavedBanner('');

    if (!isNewPassStrong) {
      setError('New password must meet all security requirements.');
      return;
    }

    if (passwords.newPass !== passwords.confirmPass) {
      setError('New passwords do not match!');
      return;
    }

    setUpdatingPass(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/settings/${encodeURIComponent(userEmail)}/password`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(passwords),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || 'Failed to update password.');
        return;
      }

      setPasswords({ current: '', newPass: '', confirmPass: '' });
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
      showSuccess('Password updated successfully!');
    } catch (err) {
      setError('Cannot connect to the server. Make sure FastAPI backend and MySQL are running.');
    } finally {
      setUpdatingPass(false);
    }
  };

  return (
    <div className="space-y-6 w-full">
      {savedBanner && (
        <div className="bg-green-50 border border-green-200 text-[#16A34A] px-4 py-3 rounded-[8px] text-[14px] font-medium flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" /> {savedBanner}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-[8px] text-[14px] font-medium flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Language & Translation Preferences */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-[#14B8A6]" />
          <h3 className="text-[16px] font-semibold text-[#142D4E]">Language & Translation</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">
              Output Text Language
            </label>
            <select
              value={settings.outputLanguage}
              onChange={(e) => setSettings({ ...settings, outputLanguage: e.target.value })}
              className="w-full h-[42px] px-3 text-[14px] text-[#1E293B] bg-white border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
            >
              <option value="English">English</option>
              <option value="Sinhala">සිංහල (Sinhala)</option>
              <option value="Tamil">தமிழ் (Tamil)</option>
            </select>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#64748B] mb-1.5">
              Sign Language Standard
            </label>
            <select
              value={settings.signStandard}
              onChange={(e) => setSettings({ ...settings, signStandard: e.target.value })}
              className="w-full h-[42px] px-3 text-[14px] text-[#1E293B] bg-white border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
            >
              <option value="SLSL (Sri Lankan Sign Language)">SLSL (Sri Lankan Sign Language)</option>
              <option value="ASL (American Sign Language)">ASL (American Sign Language)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Camera, Audio & Accessibility */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-6">
        <div className="flex items-center gap-2 mb-4">
          <Camera className="w-5 h-5 text-[#14B8A6]" />
          <h3 className="text-[16px] font-semibold text-[#142D4E]">Device & Preferences</h3>
        </div>
        <div className="divide-y divide-[#E2E8F0]">
          {[
            {
              key: 'autoStartCamera',
              title: 'Auto-start camera',
              desc: 'Automatically enable webcam when opening Sign to Text.',
            },
            {
              key: 'highContrastText',
              title: 'Large / High-contrast captions',
              desc: 'Display bigger translated text for easier reading.',
            },
            {
              key: 'soundEffects',
              title: 'Voice & feedback sounds',
              desc: 'Play subtle audio cues when a sign is recognized.',
            },
            {
              key: 'saveHistory',
              title: 'Save translation history',
              desc: 'Keep recent translations visible on your Dashboard.',
            },
          ].map((item) => (
            <div key={item.key} className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-medium text-[#1E293B]">{item.title}</p>
                <p className="text-[12px] text-[#64748B]">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => toggle(item.key)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                  settings[item.key] ? 'bg-[#0F766E]' : 'bg-[#CBD5E1]'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    settings[item.key] ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-6 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Bell className="w-5 h-5 text-[#14B8A6] mt-0.5" />
          <div>
            <h3 className="text-[16px] font-semibold text-[#142D4E]">Notifications</h3>
            <p className="text-[13px] text-[#64748B]">Receive learning reminders and platform updates.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggle('notifications')}
          className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
            settings.notifications ? 'bg-[#0F766E]' : 'bg-[#CBD5E1]'
          }`}
        >
          <div
            className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
              settings.notifications ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Save Preferences Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSaveSettings}
          disabled={savingSettings}
          className="h-[42px] px-5 bg-[#0F766E] hover:bg-[#0d655e] disabled:opacity-60 text-white text-[14px] font-medium rounded-[8px] flex items-center gap-2 transition cursor-pointer"
        >
          <Save className="w-4 h-4" /> {savingSettings ? 'Saving...' : 'Save Preferences'}
        </button>
      </div>

      {/* Security / Change Password */}
      <form onSubmit={handlePasswordChange} className="bg-white border border-[#E2E8F0] rounded-[12px] p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-5 h-5 text-[#14B8A6]" />
          <h3 className="text-[16px] font-semibold text-[#142D4E]">Change Password</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Current Password */}
          <div className="relative">
            <input
              type={showCurrent ? 'text' : 'password'}
              required
              placeholder="Current password"
              value={passwords.current}
              onChange={(e) => {
                setPasswords({ ...passwords, current: e.target.value });
                if (error) setError('');
              }}
              className="w-full h-[42px] pl-3 pr-10 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="text-[#64748B] hover:text-[#1E293B] absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
            >
              {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* New Password */}
          <div className="relative">
            <input
              type={showNew ? 'text' : 'password'}
              required
              placeholder="New password"
              value={passwords.newPass}
              onChange={(e) => {
                setPasswords({ ...passwords, newPass: e.target.value });
                if (error) setError('');
              }}
              className="w-full h-[42px] pl-3 pr-10 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="text-[#64748B] hover:text-[#1E293B] absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              aria-label={showNew ? 'Hide new password' : 'Show new password'}
            >
              {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Confirm New Password */}
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              required
              placeholder="Confirm new password"
              value={passwords.confirmPass}
              onChange={(e) => {
                setPasswords({ ...passwords, confirmPass: e.target.value });
                if (error) setError('');
              }}
              className="w-full h-[42px] pl-3 pr-10 text-[14px] text-[#1E293B] border border-[#E2E8F0] rounded-[8px] focus:outline-none focus:border-[#0F766E]"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="text-[#64748B] hover:text-[#1E293B] absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {passwords.newPass && (
          <div className="mt-3 p-3 bg-[#F5F8FA] border border-[#E2E8F0] rounded-[8px] grid grid-cols-1 sm:grid-cols-2 gap-1.5">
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

        <button
          type="submit"
          disabled={updatingPass}
          className="mt-4 h-[40px] px-5 bg-[#142D4E] hover:bg-[#1e3a5f] disabled:opacity-60 text-white text-[13px] font-medium rounded-[8px] transition cursor-pointer"
        >
          {updatingPass ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
}
