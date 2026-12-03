import React, { useState, useRef } from 'react';
import {
  User,
  Shield,
  Bell,
  Save,
  Upload,
  RotateCcw,
  KeyRound,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useHub } from '../context/HubContext';

const AVATAR_PRESETS = [
  { label: 'Ankle Lead', url: '/demo-media/avatar-lead.svg' },
  { label: 'Creator Pod', url: '/demo-media/avatar-maya.svg' },
  { label: 'Studio Mark', url: '/brand/anklegaming-mark.png' },
];

export default function SettingsPage() {
  const { user, updateUser, resetDemoWorkspace, setIsUpgradeOpen, addToast } = useHub();
  const avatarFileRef = useRef(null);

  const [tab, setTab] = useState('profile'); // 'profile' | 'account' | 'notifications'

  // Profile state
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);
  const [email, setEmail] = useState(user.email);
  const [bio, setBio] = useState(user.bio);
  const [timezone, setTimezone] = useState(user.timezone);
  const [avatar, setAvatar] = useState(user.avatar);

  // Account state
  const [workspaceName, setWorkspaceName] = useState(user.workspaceName);
  const [workspaceSlug, setWorkspaceSlug] = useState(user.workspaceSlug);
  const [twoFactor, setTwoFactor] = useState(Boolean(user.twoFactor));
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');

  // Notifications state
  const [notifs, setNotifs] = useState(
    user.notifications || {
      postPublished: true,
      postFailed: true,
      approvalRequests: true,
      weeklyDigest: true,
      tokenExpiry: true,
      desktopPush: false,
    }
  );

  const handleAvatarUpload = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatar(url);
    addToast('Avatar Preview Loaded', 'Click Save Profile to apply across the top bar.');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUser({
      name: name.trim() || user.name,
      role: role.trim() || user.role,
      email: email.trim() || user.email,
      bio,
      timezone,
      avatar,
    });
  };

  const handleSaveAccount = (e) => {
    e.preventDefault();
    if (newPass && newPass.length < 6) {
      addToast('Password Too Short', 'Choose at least 6 characters for demo password update.', 'error');
      return;
    }
    updateUser({
      workspaceName: workspaceName.trim() || user.workspaceName,
      workspaceSlug: workspaceSlug.trim() || user.workspaceSlug,
      twoFactor,
    });
    setCurrentPass('');
    setNewPass('');
  };

  const toggleNotif = (key) => {
    const updated = { ...notifs, [key]: !notifs[key] };
    setNotifs(updated);
    updateUser({ notifications: updated });
  };

  const TABS = [
    { id: 'profile', label: 'Profile Settings', icon: User },
    { id: 'account', label: 'Account & Workspace', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-6 animate-fadeUp max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight">
          Workspace &amp; Account Settings
        </h1>
        <p className="text-sm text-[#71717A] mt-0.5">
          Personalize your Ankle Social Hub profile, security preferences, and publishing alerts.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 sociafy-card p-2 w-fit">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                active
                  ? 'bg-[#F98748] text-white shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#FAF9F7]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* 1. PROFILE SETTINGS */}
      {tab === 'profile' && (
        <form onSubmit={handleSaveProfile} className="sociafy-card p-6 sm:p-8 space-y-6 animate-fadeUp">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F2EFEA]">
            <div className="flex items-center gap-4">
              <img
                src={avatar}
                alt={name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#F98748]/40 bg-[#18181B] p-0.5"
              />
              <div>
                <h3 className="text-base font-extrabold text-[#18181B]">Profile Avatar</h3>
                <p className="text-xs text-[#71717A] mt-0.5">
                  Displayed in the top navigation bar and team approval notes
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-2.5">
                  {AVATAR_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setAvatar(preset.url)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                        avatar === preset.url
                          ? 'bg-[#FFF3EB] border-[#F98748] text-[#9A3412]'
                          : 'bg-[#FAF9F7] border-[#E7E4E0] text-[#52525B]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <input
                ref={avatarFileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleAvatarUpload(e.target.files?.[0])}
              />
              <button
                type="button"
                onClick={() => avatarFileRef.current?.click()}
                className="btn-soft px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload Photo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#F98748]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Role / Title</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#F98748]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#F98748]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
                Default Scheduling Timezone
              </label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#F98748]"
              >
                <option value="UTC (Coordinated Universal Time)">UTC (Coordinated Universal Time)</option>
                <option value="IST (Asia/Kolkata · UTC+5:30)">IST (Asia/Kolkata · UTC+5:30)</option>
                <option value="EST (America/New_York · UTC-5)">EST (America/New_York · UTC-5)</option>
                <option value="GMT (Europe/London · UTC+0)">GMT (Europe/London · UTC+0)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">Bio / Pod Note</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm leading-relaxed focus:outline-none focus:bg-white focus:border-[#F98748]"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="btn-coral px-6 py-2.5 text-xs font-bold inline-flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" />
              Save Profile Settings
            </button>
          </div>
        </form>
      )}

      {/* 2. ACCOUNT & WORKSPACE SETTINGS */}
      {tab === 'account' && (
        <div className="space-y-5 animate-fadeUp">
          <form onSubmit={handleSaveAccount} className="sociafy-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F2EFEA]">
              <div>
                <h3 className="text-base font-extrabold text-[#18181B]">
                  Workspace Plan &amp; Identity
                </h3>
                <p className="text-xs text-[#71717A] mt-0.5">
                  Active Plan: <strong className="text-[#F98748]">{user.plan}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsUpgradeOpen(true)}
                className="btn-soft px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F98748]" />
                Change Plan (Demo)
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
                  Workspace Name
                </label>
                <input
                  type="text"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
                  Workspace Handle Slug
                </label>
                <input
                  type="text"
                  value={workspaceSlug}
                  onChange={(e) => setWorkspaceSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm"
                />
              </div>
            </div>

            {/* Security & Password */}
            <div className="pt-4 border-t border-[#F2EFEA] space-y-4">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#F98748]" />
                <h4 className="text-sm font-bold text-[#18181B]">Security &amp; Authentication</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
                    Current Password (Demo)
                  </label>
                  <input
                    type="password"
                    value={currentPass}
                    onChange={(e) => setCurrentPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FAF9F7] border border-[#EFECE9]">
                <div>
                  <p className="text-xs font-bold text-[#18181B]">Two-Factor Authentication (2FA)</p>
                  <p className="text-[11.5px] text-[#71717A] mt-0.5">
                    Require authenticator verification for team publishing approvals
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={twoFactor}
                  onClick={() => setTwoFactor((v) => !v)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                    twoFactor ? 'bg-[#F98748] justify-end' : 'bg-zinc-300 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="btn-coral px-6 py-2.5 text-xs font-bold inline-flex items-center gap-2"
              >
                <Save className="w-3.5 h-3.5" />
                Save Account Changes
              </button>
            </div>
          </form>

          {/* Reset Demo Data Card */}
          <div className="sociafy-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-extrabold text-[#18181B]">
                Reset Ankle Gaming Demo Dataset
              </h4>
              <p className="text-xs text-[#71717A] mt-0.5">
                Restore all initial sample channels, scheduled posts, drafts, and failed alerts to their clean starting state.
              </p>
            </div>
            <button
              type="button"
              onClick={resetDemoWorkspace}
              className="btn-soft px-4 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#F98748]" />
              Restore Defaults
            </button>
          </div>
        </div>
      )}

      {/* 3. NOTIFICATION SETTINGS */}
      {tab === 'notifications' && (
        <div className="sociafy-card p-6 sm:p-8 space-y-5 animate-fadeUp">
          <div className="flex items-center justify-between pb-4 border-b border-[#F2EFEA]">
            <div>
              <h3 className="text-base font-extrabold text-[#18181B]">
                Notification Preferences
              </h3>
              <p className="text-xs text-[#71717A] mt-0.5">
                Choose which publishing, queue, and channel health events trigger alerts.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1E9E52]">
              <CheckCircle2 className="w-4 h-4" /> Auto-saved
            </span>
          </div>

          <div className="space-y-3">
            {[
              {
                key: 'postPublished',
                title: 'Post Published Confirmation',
                desc: 'Notify when queued posts complete delivery across selected networks.',
              },
              {
                key: 'postFailed',
                title: 'Failed Queue & Delivery Alerts',
                desc: 'Immediate alert if a post pauses due to expired token or media rule mismatch.',
              },
              {
                key: 'approvalRequests',
                title: 'Team Draft & Approval Mentions',
                desc: 'Notify when Ankle Gaming teammates leave notes or submit drafts for review.',
              },
              {
                key: 'weeklyDigest',
                title: 'Weekly Cross-Platform Analytics Digest',
                desc: 'Every Monday summary of follower growth, top posts, and sentiment shifts.',
              },
              {
                key: 'tokenExpiry',
                title: 'Channel Re-authentication Reminders',
                desc: '7-day advance heads-up before OAuth sessions expire.',
              },
              {
                key: 'desktopPush',
                title: 'Desktop Browser Push Notifications',
                desc: 'Real-time popups while Ankle Social Hub is open in a background tab.',
              },
            ].map((item) => {
              const enabled = Boolean(notifs[item.key]);
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAF9F7] border border-[#EFECE9]"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-[#18181B]">{item.title}</p>
                    <p className="text-xs text-[#71717A] mt-0.5">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => toggleNotif(item.key)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                      enabled ? 'bg-[#F98748] justify-end' : 'bg-zinc-300 justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
