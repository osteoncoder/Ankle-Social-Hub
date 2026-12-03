import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  Search,
  Plus,
  CalendarClock,
  Edit3,
  Send,
  RotateCcw,
  Copy,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Heart,
  MessageCircle,
  Share2,
  ExternalLink,
} from 'lucide-react';
import { useHub } from '../context/HubContext';
import { PLATFORM_META } from '../data/mockData';
import { PlatformBadge, PlatformGlyph } from '../components/common/PlatformIcon';
import Modal from '../components/common/Modal';

export default function PublishingQueuePage() {
  const {
    posts,
    savePost,
    reschedulePost,
    publishNowDemo,
    retryFailedPost,
    duplicatePost,
    deletePost,
    setComposerSeed,
  } = useHub();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialTab = searchParams.get('tab') || 'scheduled';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [platformFilter, setPlatformFilter] = useState('all');
  const [query, setQuery] = useState('');

  // Quick Edit Modal State
  const [editingPost, setEditingPost] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [editPlatforms, setEditPlatforms] = useState([]);

  // Reschedule Modal State
  const [reschedulingPost, setReschedulingPost] = useState(null);
  const [newSchedule, setNewSchedule] = useState('');

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab && ['scheduled', 'draft', 'published', 'failed', 'all'].includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setSearchParams(tabId === 'scheduled' ? {} : { tab: tabId });
  };

  const counts = useMemo(
    () => ({
      scheduled: posts.filter((p) => p.status === 'scheduled').length,
      draft: posts.filter((p) => p.status === 'draft').length,
      published: posts.filter((p) => p.status === 'published').length,
      failed: posts.filter((p) => p.status === 'failed').length,
      all: posts.length,
    }),
    [posts]
  );

  const visibleList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts
      .filter((p) => {
        const okTab = activeTab === 'all' || p.status === activeTab;
        const okPlat = platformFilter === 'all' || p.platforms.includes(platformFilter);
        const okSearch =
          !q ||
          p.title?.toLowerCase().includes(q) ||
          p.caption?.toLowerCase().includes(q) ||
          p.hashtags?.some((h) => h.toLowerCase().includes(q));
        return okTab && okPlat && okSearch;
      })
      .sort((a, b) => new Date(a.scheduledAt || 0) - new Date(b.scheduledAt || 0));
  }, [posts, activeTab, platformFilter, query]);

  const openQuickEdit = (post) => {
    setEditingPost(post);
    setEditTitle(post.title || '');
    setEditCaption(post.caption || '');
    setEditPlatforms(post.platforms || ['instagram']);
  };

  const handleSaveQuickEdit = () => {
    if (!editingPost) return;
    savePost({
      ...editingPost,
      title: editTitle.trim() || editingPost.title,
      caption: editCaption.trim() || editingPost.caption,
      platforms: editPlatforms.length ? editPlatforms : editingPost.platforms,
    });
    setEditingPost(null);
  };

  const openReschedule = (post) => {
    setReschedulingPost(post);
    setNewSchedule(post.scheduledAt ? post.scheduledAt.slice(0, 16) : '2026-12-06T18:00');
  };

  const handleConfirmReschedule = () => {
    if (!reschedulingPost || !newSchedule) return;
    reschedulePost(reschedulingPost.id, `${newSchedule}:00`);
    setReschedulingPost(null);
  };

  const toggleEditPlatform = (pid) => {
    setEditPlatforms((prev) =>
      prev.includes(pid)
        ? prev.length > 1
          ? prev.filter((x) => x !== pid)
          : prev
        : [...prev, pid]
    );
  };

  const TABS = [
    { id: 'scheduled', label: 'Scheduled', count: counts.scheduled },
    { id: 'draft', label: 'Drafts', count: counts.draft },
    { id: 'published', label: 'Published', count: counts.published },
    { id: 'failed', label: 'Failed', count: counts.failed, alert: counts.failed > 0 },
    { id: 'all', label: 'All Items', count: counts.all },
  ];

  return (
    <div className="space-y-6 animate-fadeUp">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight">
            Publishing Queue
          </h1>
          <p className="text-sm text-[#71717A] mt-0.5">
            Review scheduled slots, polish drafts, inspect published reach, and recover failed posts.
          </p>
        </div>

        <Link
          to="/create-post"
          onClick={() => setComposerSeed(null)}
          className="btn-coral px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Post to Queue
        </Link>
      </div>

      {/* Tabs + Search + Platform Filter */}
      <div className="sociafy-card p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => switchTab(t.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                  active
                    ? 'bg-[#18181B] text-white shadow-xs'
                    : 'bg-[#F6F6F7] text-[#52525B] hover:bg-[#ECECEE]'
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10.5px] font-extrabold ${
                    active
                      ? 'bg-white/20 text-white'
                      : t.alert
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-white text-[#52525B]'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-[#8E8E98] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search caption or #tag..."
              className="w-full pl-9 pr-3.5 py-2 rounded-full bg-[#FAF9F7] border border-[#E7E4E0] text-xs focus:outline-none focus:bg-white focus:border-[#F98748]"
            />
          </div>

          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="px-3.5 py-2 rounded-full bg-[#F6F6F7] border border-[#ECEAE8] text-xs font-bold text-[#3F3F46] focus:outline-none"
          >
            <option value="all">All Platforms</option>
            {Object.values(PLATFORM_META).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Queue List */}
      {visibleList.length === 0 ? (
        <div className="sociafy-card p-12 text-center">
          <p className="text-base font-extrabold text-[#18181B]">
            No posts in this queue view
          </p>
          <p className="text-xs text-[#71717A] mt-1 mb-5">
            Create a new multi-channel update or adjust your search &amp; platform filters.
          </p>
          <Link to="/create-post" className="btn-coral px-5 py-2.5 text-xs font-bold inline-block">
            Create New Post
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleList.map((post) => {
            const isFailed = post.status === 'failed';
            const isPublished = post.status === 'published';
            const isDraft = post.status === 'draft';

            return (
              <div
                key={post.id}
                className={`sociafy-card p-5 transition-all ${
                  isFailed ? 'border-rose-200 bg-rose-50/20' : ''
                }`}
              >
                <div className="flex flex-col lg:flex-row gap-5 justify-between">
                  {/* Left Media + Content */}
                  <div className="flex flex-col sm:flex-row gap-4 flex-1 min-w-0">
                    {post.media ? (
                      <img
                        src={post.media.url}
                        alt={post.title}
                        className="w-full sm:w-40 h-36 sm:h-28 rounded-2xl object-cover border border-[#EAE6E1] shrink-0"
                      />
                    ) : (
                      <div className="w-full sm:w-40 h-24 sm:h-28 rounded-2xl bg-[#FAF9F7] border border-[#EAE6E1] flex flex-col items-center justify-center text-xs font-bold text-[#8E8E98] shrink-0">
                        Text Update
                      </div>
                    )}

                    <div className="flex-1 min-w-0 space-y-2">
                      {/* Top Meta Strip */}
                      <div className="flex flex-wrap items-center gap-2">
                        {isPublished ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EAFBF0] text-[#1E9E52]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Published
                          </span>
                        ) : isFailed ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Delivery Failed
                          </span>
                        ) : isDraft ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F3F3F5] text-[#52525B]">
                            Draft
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF2EA] text-[#EA6A24]">
                            <Clock className="w-3.5 h-3.5" />
                            Scheduled
                          </span>
                        )}

                        {post.scheduledAt && (
                          <span className="text-xs font-semibold text-[#52525B]">
                            {new Date(post.scheduledAt).toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}{' '}
                            ·{' '}
                            {new Date(post.scheduledAt).toLocaleTimeString('en-US', {
                              hour: 'numeric',
                              minute: '2-digit',
                            })}
                          </span>
                        )}

                        <span className="text-[11px] text-[#8E8E98]">
                          by {post.author || 'Ankle Team'}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-extrabold text-[#18181B]">
                        {post.title}
                      </h3>

                      <p className="text-xs text-[#3F3F46] leading-relaxed line-clamp-2">
                        {post.caption}
                      </p>

                      {post.hashtags?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {post.hashtags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] font-semibold text-[#0284C7]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Failed Diagnostic Box */}
                      {isFailed && post.errorReason && (
                        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
                          {post.errorReason}
                        </div>
                      )}

                      {/* Published Metrics Strip */}
                      {isPublished && post.metrics && (
                        <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#52525B]">
                          <span className="inline-flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-[#F98748]" />
                            {post.metrics.likes?.toLocaleString()} likes
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MessageCircle className="w-3.5 h-3.5 text-[#E860F0]" />
                            {post.metrics.comments?.toLocaleString()} replies
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Share2 className="w-3.5 h-3.5 text-[#38B6FF]" />
                            {post.metrics.shares?.toLocaleString()} shares
                          </span>
                          <span className="text-[#1E9E52] font-bold">
                            {post.metrics.impressions} impressions
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Platforms + Action Buttons */}
                  <div className="flex flex-col justify-between items-start lg:items-end gap-3 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-[#F2EFEA]">
                    <div className="flex flex-wrap gap-1.5">
                      {post.platforms.map((pl) => (
                        <PlatformBadge key={pl} platform={pl} />
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {isFailed && (
                        <button
                          type="button"
                          onClick={() => retryFailedPost(post.id)}
                          className="btn-coral px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Retry (Demo)
                        </button>
                      )}

                      {!isPublished && (
                        <button
                          type="button"
                          onClick={() => openReschedule(post)}
                          className="btn-soft px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1"
                        >
                          <CalendarClock className="w-3.5 h-3.5 text-[#F98748]" />
                          Reschedule
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => openQuickEdit(post)}
                        className="btn-soft px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </button>

                      {(post.status === 'scheduled' || post.status === 'draft') && (
                        <button
                          type="button"
                          onClick={() => publishNowDemo(post.id)}
                          className="px-3 py-1.5 rounded-full bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Send className="w-3 h-3 text-[#38B6FF]" />
                          Publish Now
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => duplicatePost(post.id)}
                        className="w-8 h-8 rounded-full bg-[#F6F6F7] hover:bg-[#ECECEE] flex items-center justify-center text-[#52525B]"
                        title="Duplicate to Drafts"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => deletePost(post.id)}
                        className="w-8 h-8 rounded-full bg-[#F6F6F7] hover:bg-rose-50 flex items-center justify-center text-[#52525B] hover:text-rose-600"
                        title="Remove Post"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Edit Modal */}
      <Modal
        isOpen={Boolean(editingPost)}
        onClose={() => setEditingPost(null)}
        title="Quick Edit Queue Item"
        subtitle="Update copy & channels right here, or launch full composer for media & custom fields"
        footer={
          editingPost && (
            <>
              <button
                type="button"
                onClick={() => {
                  const p = editingPost;
                  setEditingPost(null);
                  setComposerSeed(p);
                  navigate('/create-post');
                }}
                className="btn-soft px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 mr-auto"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Full Composer
              </button>
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="btn-soft px-4 py-2 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveQuickEdit}
                className="btn-coral px-5 py-2 text-xs font-bold"
              >
                Save Changes
              </button>
            </>
          )
        }
      >
        {editingPost && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1">Post Title</label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1">Caption</label>
              <textarea
                rows={4}
                value={editCaption}
                onChange={(e) => setEditCaption(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
                Target Channels
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.values(PLATFORM_META).map((p) => {
                  const on = editPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => toggleEditPlatform(p.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
                        on
                          ? 'bg-[#FFF3EB] border-[#F98748] text-[#9A3412]'
                          : 'bg-[#FAF9F7] border-[#E7E4E0] text-[#71717A]'
                      }`}
                    >
                      <PlatformGlyph platform={p.id} className="w-3.5 h-3.5" />
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Reschedule Modal */}
      <Modal
        isOpen={Boolean(reschedulingPost)}
        onClose={() => setReschedulingPost(null)}
        title="Reschedule Publishing Slot"
        subtitle={reschedulingPost?.title}
        footer={
          <>
            <button
              type="button"
              onClick={() => setReschedulingPost(null)}
              className="btn-soft px-4 py-2 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmReschedule}
              className="btn-coral px-5 py-2 text-xs font-bold"
            >
              Confirm New Schedule
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
              Select Date &amp; Time
            </label>
            <input
              type="datetime-local"
              value={newSchedule}
              onChange={(e) => setNewSchedule(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm font-bold"
            />
          </div>

          <div>
            <p className="text-xs font-bold text-[#71717A] mb-2">Quick Optimal Windows:</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Tomorrow · 12:00 PM', val: '2026-12-04T12:00' },
                { label: 'Tomorrow · 6:00 PM', val: '2026-12-04T18:00' },
                { label: 'Saturday · 3:00 PM', val: '2026-12-05T15:00' },
                { label: 'Monday · 10:00 AM', val: '2026-12-07T10:00' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setNewSchedule(opt.val)}
                  className={`p-2.5 rounded-xl border text-xs font-bold text-left ${
                    newSchedule === opt.val
                      ? 'bg-[#FFF3EB] border-[#F98748] text-[#9A3412]'
                      : 'bg-[#FAF9F7] border-[#E7E4E0] text-[#3F3F46]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
