import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, FileText, Radio, LayoutGrid, BarChart3, Calendar, Send, Settings } from 'lucide-react';
import Modal from './Modal';
import { useHub } from '../../context/HubContext';
import { PlatformBadge } from './PlatformIcon';

const QUICK_ROUTES = [
  { label: 'Dashboard Overview', path: '/dashboard', icon: LayoutGrid, hint: 'KPIs & recent activity' },
  { label: 'Create New Post', path: '/create-post', icon: Send, hint: 'Multi-platform composer' },
  { label: 'Social Media Analytics', path: '/analytics', icon: BarChart3, hint: 'Reach, sentiment & heatmap' },
  { label: 'Content Calendar', path: '/calendar', icon: Calendar, hint: 'Month, week & day schedule' },
  { label: 'Publishing Queue', path: '/queue', icon: FileText, hint: 'Scheduled, drafts & failed' },
  { label: 'Social Channels', path: '/channels', icon: Radio, hint: '5 connected platform cards' },
  { label: 'Workspace Settings', path: '/settings', icon: Settings, hint: 'Profile, account & alerts' },
];

export default function CommandSearchModal() {
  const { isSearchOpen, setIsSearchOpen, posts, channels, setComposerSeed } = useHub();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        routes: QUICK_ROUTES,
        posts: posts.slice(0, 4),
        channels: channels.slice(0, 3),
      };
    }
    return {
      routes: QUICK_ROUTES.filter(
        (r) => r.label.toLowerCase().includes(q) || r.hint.toLowerCase().includes(q)
      ),
      posts: posts.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.caption?.toLowerCase().includes(q) ||
          p.hashtags?.some((h) => h.toLowerCase().includes(q))
      ),
      channels: channels.filter(
        (c) =>
          c.accountName.toLowerCase().includes(q) ||
          c.handle.toLowerCase().includes(q) ||
          c.platform.toLowerCase().includes(q)
      ),
    };
  }, [query, posts, channels]);

  const go = (path) => {
    setIsSearchOpen(false);
    setQuery('');
    navigate(path);
  };

  return (
    <Modal
      isOpen={isSearchOpen}
      onClose={() => setIsSearchOpen(false)}
      title="Quick Search & Command Hub"
      subtitle="Jump to any page, scheduled post, hashtag, or Ankle Gaming social channel"
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8E8E98] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, #AnkleGaming posts, channels..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F6F6F7] border border-[#EAE8E5] text-sm text-[#18181B] placeholder:text-[#8E8E98] focus:outline-none focus:bg-white focus:border-[#F98748]"
          />
        </div>

        {results.routes.length > 0 && (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E98] mb-2">Pages</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {results.routes.map((r) => {
                const Icon = r.icon;
                return (
                  <button
                    key={r.path}
                    type="button"
                    onClick={() => go(r.path)}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F7] hover:bg-[#FFF3EB] border border-[#EFECE9] hover:border-[#FDD8C1] text-left transition-all group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#ECE8E4] flex items-center justify-center text-[#52525B] group-hover:text-[#F98748]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#18181B]">{r.label}</p>
                        <p className="text-[11px] text-[#71717A]">{r.hint}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#F98748]" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {results.posts.length > 0 && (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E98] mb-2">
              Matching Posts ({results.posts.length})
            </p>
            <div className="space-y-1.5">
              {results.posts.slice(0, 4).map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => {
                    setComposerSeed(post);
                    go('/create-post');
                  }}
                  className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[#FAF9F7] border border-transparent hover:border-[#EFECE9] text-left transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#18181B] truncate">{post.title}</p>
                    <p className="text-[11px] text-[#71717A] truncate">{post.caption}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {post.platforms.slice(0, 2).map((pl) => (
                      <PlatformBadge key={pl} platform={pl} compact />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {results.routes.length === 0 && results.posts.length === 0 && results.channels.length === 0 && (
          <p className="text-center text-sm text-[#71717A] py-6">
            No matches for &ldquo;{query}&rdquo;. Try searching &ldquo;Neon Rift&rdquo;, &ldquo;Analytics&rdquo;, or &ldquo;Instagram&rdquo;.
          </p>
        )}
      </div>
    </Modal>
  );
}
