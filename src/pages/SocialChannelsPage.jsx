import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  Power,
  Settings2,
  RefreshCw,
  Clock,
  Shield,
  Plus,
  Search,
} from 'lucide-react';
import { useHub } from '../context/HubContext';
import { PLATFORM_META } from '../data/mockData';
import { PlatformCircleIcon, PlatformSolidPill } from '../components/common/PlatformIcon';
import Modal from '../components/common/Modal';

export default function SocialChannelsPage() {
  const { channels, toggleChannelStatus, updateChannelSettings, addToast } = useHub();

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [configuring, setConfiguring] = useState(null);
  const [editHandle, setEditHandle] = useState('');
  const [editWindow, setEditWindow] = useState('');
  const [editBio, setEditBio] = useState('');

  const filteredChannels = useMemo(() => {
    return channels.filter((c) => {
      const matchStatus = filter === 'all' ? true : c.status === filter;
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        c.accountName.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        PLATFORM_META[c.platform]?.name.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [channels, filter, search]);

  const openConfig = (ch) => {
    setConfiguring(ch);
    setEditHandle(ch.handle);
    setEditWindow(ch.defaultWindow);
    setEditBio(ch.bio);
  };

  const saveConfig = () => {
    if (!configuring) return;
    updateChannelSettings(configuring.id, {
      handle: editHandle,
      defaultWindow: editWindow,
      bio: editBio,
    });
    setConfiguring(null);
  };

  const counts = {
    all: channels.length,
    connected: channels.filter((c) => c.status === 'connected').length,
    reauth: channels.filter((c) => c.status === 'reauth').length,
    disconnected: channels.filter((c) => c.status === 'disconnected').length,
  };

  return (
    <div className="space-y-6 animate-fadeUp">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight">
            Social Channels
          </h1>
          <p className="text-sm text-[#71717A] mt-0.5">
            Manage Instagram, Facebook, LinkedIn, X, and Google Business Profile connections &amp; queue windows.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              channels.forEach((ch) => {
                if (ch.status !== 'connected') toggleChannelStatus(ch.id, 'connected');
              });
              addToast('All 5 Channels Synced', 'Every demo channel is now marked Connected.');
            }}
            className="btn-soft px-4 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Sync All Channels
          </button>
          <Link
            to="/create-post"
            className="btn-coral px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            New Post
          </Link>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sociafy-card p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'All Platforms', count: counts.all },
            { id: 'connected', label: 'Connected', count: counts.connected },
            { id: 'reauth', label: 'Needs Reauth', count: counts.reauth },
            { id: 'disconnected', label: 'Disconnected', count: counts.disconnected },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                filter === tab.id
                  ? 'bg-[#18181B] text-white shadow-xs'
                  : 'bg-[#F6F6F7] text-[#52525B] hover:bg-[#ECECEE]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10.5px] ${
                  filter === tab.id ? 'bg-white/20 text-white' : 'bg-white text-[#52525B]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by handle or network..."
            className="w-full pl-9 pr-3.5 py-2 rounded-full bg-[#FAF9F7] border border-[#EAE7E2] text-xs focus:outline-none focus:bg-white focus:border-[#F98748]"
          />
        </div>
      </div>

      {/* 5 Platform Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredChannels.map((ch) => {
          const meta = PLATFORM_META[ch.platform];
          const isConnected = ch.status === 'connected';
          const isReauth = ch.status === 'reauth';

          return (
            <div
              key={ch.id}
              className="sociafy-card sociafy-card-hover p-6 flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Icon + Status Pill */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <PlatformCircleIcon platform={ch.platform} size="lg" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-extrabold text-[#18181B]">
                          {meta?.name}
                        </h3>
                      </div>
                      <p className="text-xs font-semibold text-[#52525B]">{ch.handle}</p>
                      <p className="text-[11px] text-[#8E8E98]">{ch.accountType}</p>
                    </div>
                  </div>

                  {isConnected ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#EAFBF0] text-[#1E9E52] border border-[#C6F1D6]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Connected
                    </span>
                  ) : isReauth ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FFF2EA] text-[#EA6A24] border border-[#FDD8C2]">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Needs Reauth
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F4F4F5] text-[#71717A] border border-[#E4E4E7]">
                      Disconnected
                    </span>
                  )}
                </div>

                {/* Bio / Account note */}
                <p className="mt-4 text-xs text-[#52525B] leading-relaxed bg-[#FAF9F7] p-3 rounded-xl border border-[#F1EEEA]">
                  {ch.bio}
                </p>

                {/* Account Metrics Grid */}
                <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                  <div className="p-2.5 rounded-xl bg-[#FAF9F7] border border-[#EFECE9]">
                    <p className="text-sm font-extrabold text-[#18181B]">{ch.followers}</p>
                    <p className="text-[10.5px] text-[#71717A]">
                      {ch.platform === 'gbp' ? 'Profile Views' : 'Followers'}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FAF9F7] border border-[#EFECE9]">
                    <p className="text-sm font-extrabold text-[#18181B]">{ch.engagementRate}</p>
                    <p className="text-[10.5px] text-[#71717A]">Engagement</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FAF9F7] border border-[#EFECE9]">
                    <p className="text-sm font-extrabold text-[#F98748]">{ch.queuedCount}</p>
                    <p className="text-[10.5px] text-[#71717A]">Queued</p>
                  </div>
                </div>

                {/* Schedule Window & Auto-Publish Toggle */}
                <div className="mt-4 pt-3.5 border-t border-[#F3F0EC] space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-[#52525B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#F98748]" />
                      {ch.defaultWindow}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-semibold text-[#52525B]">
                      Auto-publish queued posts
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={ch.autoPublish}
                      onClick={() =>
                        updateChannelSettings(ch.id, { autoPublish: !ch.autoPublish })
                      }
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                        ch.autoPublish ? 'bg-[#F98748] justify-end' : 'bg-zinc-300 justify-start'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="mt-5 pt-3.5 border-t border-[#F3F0EC] flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#8E8E98] truncate">{ch.lastSynced}</span>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openConfig(ch)}
                    className="btn-soft px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Settings2 className="w-3.5 h-3.5" />
                    Configure
                  </button>

                  {isConnected ? (
                    <button
                      type="button"
                      onClick={() => toggleChannelStatus(ch.id, 'disconnected')}
                      className="px-3 py-1.5 rounded-full text-xs font-bold border border-[#E5E2DD] text-[#52525B] hover:text-rose-600 hover:border-rose-200 inline-flex items-center gap-1 transition-colors"
                    >
                      <Power className="w-3.5 h-3.5" />
                      Disconnect
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleChannelStatus(ch.id, 'connected')}
                      className="btn-coral px-3.5 py-1.5 text-xs font-bold"
                    >
                      {isReauth ? 'Re-authenticate' : 'Connect (Demo)'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Architecture Readiness Note */}
      <div className="sociafy-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#EAF7FF] text-[#0284C7] flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#18181B]">
              Prepared for Future OAuth 2.0 &amp; Webhook Integration
            </h4>
            <p className="text-xs text-[#71717A] mt-0.5 leading-relaxed">
              Connection toggles currently simulate account states locally without requesting real social media tokens or publishing to live profiles.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {Object.keys(PLATFORM_META).map((p) => (
            <PlatformSolidPill key={p} platform={p} size="sm" />
          ))}
        </div>
      </div>

      {/* Configure Channel Modal */}
      <Modal
        isOpen={Boolean(configuring)}
        onClose={() => setConfiguring(null)}
        title={configuring ? `Configure ${PLATFORM_META[configuring.platform]?.name}` : 'Configure'}
        subtitle="Update channel handle, queue schedule window & profile summary (Demo)"
        footer={
          <>
            <button
              type="button"
              onClick={() => setConfiguring(null)}
              className="btn-soft px-4 py-2 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveConfig}
              className="btn-coral px-5 py-2 text-xs font-bold"
            >
              Save Channel Settings
            </button>
          </>
        }
      >
        {configuring && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                Account Handle / Page URL
              </label>
              <input
                type="text"
                value={editHandle}
                onChange={(e) => setEditHandle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                Default Publishing Queue Window
              </label>
              <input
                type="text"
                value={editWindow}
                onChange={(e) => setEditWindow(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                Channel Description / Internal Note
              </label>
              <textarea
                rows={3}
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs leading-relaxed"
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
