import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Radio,
  FileText,
  CalendarClock,
  CheckCircle2,
  AlertTriangle,
  Plus,
  RefreshCw,
  ArrowUpRight,
  Clock,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useHub } from '../context/HubContext';
import { PlatformCircleIcon, PlatformBadge } from '../components/common/PlatformIcon';
import { KpiGridSkeleton, ChartCardSkeleton } from '../components/common/Skeleton';

const VELOCITY_SERIES = {
  Week: [
    { label: 'Mon', engagements: 3200, scheduled: 4 },
    { label: 'Tue', engagements: 4100, scheduled: 5 },
    { label: 'Wed', engagements: 3850, scheduled: 3 },
    { label: 'Thu', engagements: 5420, scheduled: 6 },
    { label: 'Fri', engagements: 6180, scheduled: 7 },
    { label: 'Sat', engagements: 5890, scheduled: 5 },
    { label: 'Sun', engagements: 4620, scheduled: 4 },
  ],
  Month: [
    { label: 'Wk 1', engagements: 11200, scheduled: 14 },
    { label: 'Wk 2', engagements: 13800, scheduled: 18 },
    { label: 'Wk 3', engagements: 12450, scheduled: 16 },
    { label: 'Wk 4', engagements: 15920, scheduled: 21 },
  ],
};

function CustomVelocityTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-2xl border border-[#ECE8E3] shadow-floatTip px-3.5 py-2.5 text-xs">
      <p className="font-bold text-[#18181B] mb-1">{label}</p>
      <div className="flex items-center gap-2 text-[#52525B]">
        <span className="w-2 h-2 rounded-full bg-[#F98748]" />
        <span>Engagements:</span>
        <strong className="text-[#18181B]">{payload[0]?.value?.toLocaleString()}</strong>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const {
    channels,
    posts,
    activities,
    dataViewMode,
    setDataViewMode,
    isLoadingSkeleton,
    triggerSkeletonRefresh,
    toggleChannelStatus,
    retryFailedPost,
    setComposerSeed,
  } = useHub();

  const navigate = useNavigate();
  const [chartRange, setChartRange] = useState('Week');
  const [activityFilter, setActivityFilter] = useState('all');

  const stats = useMemo(() => {
    const connected = channels.filter((c) => c.status === 'connected').length;
    const reauth = channels.filter((c) => c.status === 'reauth').length;
    const scheduled = posts.filter((p) => p.status === 'scheduled').length;
    const published = posts.filter((p) => p.status === 'published').length;
    const failed = posts.filter((p) => p.status === 'failed').length;
    const drafts = posts.filter((p) => p.status === 'draft').length;
    const total = posts.length;
    return { connected, reauth, scheduled, published, failed, drafts, total };
  }, [channels, posts]);

  const filteredActivities = useMemo(() => {
    if (activityFilter === 'all') return activities;
    return activities.filter((a) => a.type === activityFilter);
  }, [activities, activityFilter]);

  const upcomingPosts = useMemo(() => {
    return posts
      .filter((p) => p.status === 'scheduled')
      .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
      .slice(0, 4);
  }, [posts]);

  return (
    <div className="space-y-6 animate-fadeUp">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight">
            Social Command Dashboard
          </h1>
          <p className="text-sm text-[#71717A] mt-0.5">
            Monitor connected Ankle Gaming channels, publishing queues, and community momentum in one place.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => triggerSkeletonRefresh(600)}
            className="btn-soft px-4 py-2.5 text-xs font-bold inline-flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingSkeleton ? 'animate-spin' : ''}`} />
            Sync Preview
          </button>
          <Link
            to="/create-post"
            onClick={() => setComposerSeed(null)}
            className="btn-coral px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Create Post
          </Link>
        </div>
      </div>

      {/* Empty-Account Banner when switched to Clean Mode */}
      {dataViewMode !== 'demo' && (
        <div className="promo-aurora-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#ECE8E3] flex items-center justify-center text-[#38B6FF]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#18181B]">
                Viewing Unpopulated Clean Account Mode
              </p>
              <p className="text-[11.5px] text-[#52525B]">
                Demo records are hidden so you can inspect empty states or create posts from scratch.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDataViewMode('demo')}
            className="btn-coral px-4 py-2 text-xs font-bold"
          >
            Switch Back to Demo Data
          </button>
        </div>
      )}

      {/* 5 Required KPI Cards */}
      {isLoadingSkeleton ? (
        <KpiGridSkeleton count={5} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* 1. Connected Accounts */}
          <Link
            to="/channels"
            className="kpi-card-featured sociafy-card-hover rounded-[18px] p-5 block"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#52525B]">Connected Accounts</span>
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#38B6FF] to-[#0284C7] text-white flex items-center justify-center shadow-xs">
                <Radio className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-[28px] font-extrabold tracking-tight text-[#18181B]">
                {stats.connected}
                <span className="text-base font-bold text-[#8E8E98]">/{channels.length}</span>
              </span>
              {stats.reauth > 0 ? (
                <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#FFF2EA] text-[#EA6A24]">
                  {stats.reauth} reauth
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#EAFBF0] text-[#1E9E52]">
                  All healthy
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#8E8E98] mt-1">5 platforms supported</p>
          </Link>

          {/* 2. Total Posts */}
          <Link to="/queue" className="sociafy-card sociafy-card-hover p-5 block">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#52525B]">Total Posts</span>
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E860F0] to-[#C026D3] text-white flex items-center justify-center shadow-xs">
                <FileText className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-[28px] font-extrabold tracking-tight text-[#18181B]">
                {stats.total}
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#EAFBF0] text-[#1E9E52]">
                +{stats.drafts} drafts
              </span>
            </div>
            <p className="text-[11px] text-[#8E8E98] mt-1">in active workspace</p>
          </Link>

          {/* 3. Scheduled Posts */}
          <Link to="/queue?tab=scheduled" className="sociafy-card sociafy-card-hover p-5 block">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#52525B]">Scheduled Posts</span>
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FA9258] to-[#F47635] text-white flex items-center justify-center shadow-xs">
                <CalendarClock className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-[28px] font-extrabold tracking-tight text-[#18181B]">
                {stats.scheduled}
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#FFF2EA] text-[#EA6A24]">
                Auto-queue
              </span>
            </div>
            <p className="text-[11px] text-[#8E8E98] mt-1">ready on calendar</p>
          </Link>

          {/* 4. Published Posts */}
          <Link to="/queue?tab=published" className="sociafy-card sociafy-card-hover p-5 block">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#52525B]">Published Posts</span>
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6CE079] to-[#22A958] text-white flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-[28px] font-extrabold tracking-tight text-[#18181B]">
                {stats.published}
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#EAFBF0] text-[#1E9E52]">
                ↗ +14.2%
              </span>
            </div>
            <p className="text-[11px] text-[#8E8E98] mt-1">delivered smoothly</p>
          </Link>

          {/* 5. Failed Posts */}
          <Link to="/queue?tab=failed" className="sociafy-card sociafy-card-hover p-5 block">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#52525B]">Failed Posts</span>
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FB7185] to-[#E11D48] text-white flex items-center justify-center shadow-xs">
                <AlertTriangle className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-[28px] font-extrabold tracking-tight text-[#18181B]">
                {stats.failed}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold ${
                  stats.failed > 0
                    ? 'bg-rose-50 text-rose-600'
                    : 'bg-[#EAFBF0] text-[#1E9E52]'
                }`}
              >
                {stats.failed > 0 ? 'Needs review' : '0 issues'}
              </span>
            </div>
            <p className="text-[11px] text-[#8E8E98] mt-1">one-click retry ready</p>
          </Link>
        </div>
      )}

      {/* Middle Section: Engagement Velocity Chart + Connected Channels Card */}
      {isLoadingSkeleton ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7"><ChartCardSkeleton /></div>
          <div className="lg:col-span-5"><ChartCardSkeleton /></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Engagement Velocity Chart */}
          <div className="lg:col-span-7 sociafy-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-[15.5px] font-bold text-[#18181B]">
                  Publishing &amp; Engagement Momentum
                </h2>
                <p className="text-xs text-[#71717A] mt-0.5">
                  Daily community interactions across Ankle Gaming demo channels
                </p>
              </div>
              <div className="flex items-center gap-1 bg-[#F6F6F7] p-1 rounded-full border border-[#ECEAE8]">
                {['Week', 'Month'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setChartRange(tab)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      chartRange === tab
                        ? 'bg-white text-[#18181B] shadow-2xs'
                        : 'text-[#71717A] hover:text-[#18181B]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={VELOCITY_SERIES[chartRange]} barSize={36}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F2EFEA" />
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#71717A', fontSize: 12, fontWeight: 500 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#8E8E98', fontSize: 11 }}
                  />
                  <Tooltip content={<CustomVelocityTooltip />} cursor={{ fill: '#FAF9F7', radius: 12 }} />
                  <Bar
                    dataKey="engagements"
                    fill="#F98748"
                    radius={[12, 12, 12, 12]}
                    background={{ fill: '#F5F4F2', radius: 12 }}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Connected Accounts Overview */}
          <div className="lg:col-span-5 sociafy-card p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-[15.5px] font-bold text-[#18181B]">Connected Accounts</h2>
                  <p className="text-xs text-[#71717A] mt-0.5">
                    Channel sync &amp; token health (Demo)
                  </p>
                </div>
                <Link
                  to="/channels"
                  className="text-xs font-bold text-[#F98748] hover:underline inline-flex items-center gap-1"
                >
                  Manage <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-2.5">
                {channels.map((ch) => (
                  <div
                    key={ch.id}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#FAF9F7] border border-[#EFECE9]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <PlatformCircleIcon platform={ch.platform} size="md" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#18181B] truncate">{ch.accountName}</p>
                        <p className="text-[11px] text-[#71717A] truncate">
                          {ch.handle} · <strong className="text-[#3F3F46]">{ch.followers}</strong>
                        </p>
                      </div>
                    </div>

                    {ch.status === 'connected' ? (
                      <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-[#EAFBF0] text-[#1E9E52] shrink-0">
                        Connected
                      </span>
                    ) : ch.status === 'reauth' ? (
                      <button
                        type="button"
                        onClick={() => toggleChannelStatus(ch.id, 'connected')}
                        className="px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-[#FFF2EA] text-[#EA6A24] hover:bg-[#FFE4D3] shrink-0 inline-flex items-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Re-verify
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleChannelStatus(ch.id, 'connected')}
                        className="px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-white border border-[#E5E2DD] text-[#52525B] hover:border-[#F98748] shrink-0"
                      >
                        Connect
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Section: Upcoming Queue + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Next in Publishing Queue */}
        <div className="lg:col-span-7 sociafy-card p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-[15.5px] font-bold text-[#18181B]">Upcoming Publishing Queue</h2>
              <p className="text-xs text-[#71717A] mt-0.5">
                Next scheduled campaigns ready for delivery
              </p>
            </div>
            <Link
              to="/queue"
              className="btn-soft px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1"
            >
              View Full Queue <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {upcomingPosts.length === 0 ? (
            <div className="py-10 text-center bg-[#FAF9F7] rounded-2xl border border-dashed border-[#E3DFDA]">
              <p className="text-sm font-bold text-[#18181B]">No scheduled posts yet</p>
              <p className="text-xs text-[#71717A] mt-1 mb-4">
                Start scheduling multi-platform updates from the composer.
              </p>
              <Link to="/create-post" className="btn-coral px-4 py-2 text-xs font-bold inline-block">
                Schedule a Post
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingPosts.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF9F7] hover:bg-[#FFF8F3] border border-[#EFECE9] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {post.media ? (
                      <img
                        src={post.media.url}
                        alt={post.title}
                        className="w-16 h-12 rounded-xl object-cover shrink-0 border border-[#EAE6E1]"
                      />
                    ) : (
                      <div className="w-16 h-12 rounded-xl bg-white border border-[#EAE6E1] flex items-center justify-center text-xs font-bold text-[#8E8E98] shrink-0">
                        Text
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#18181B] truncate">{post.title}</p>
                      <div className="flex items-center gap-2 text-[11px] text-[#71717A] mt-0.5">
                        <Clock className="w-3 h-3 text-[#F98748]" />
                        <span>
                          {new Date(post.scheduledAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}{' '}
                          at{' '}
                          {new Date(post.scheduledAt).toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                    <div className="flex items-center gap-1">
                      {post.platforms.map((pl) => (
                        <PlatformBadge key={pl} platform={pl} compact />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setComposerSeed(post);
                        navigate('/create-post');
                      }}
                      className="btn-soft px-3 py-1.5 text-[11px] font-bold"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Failed Alert Banner if any failed posts exist */}
          {stats.failed > 0 && (
            <div className="mt-4 p-3.5 rounded-2xl bg-rose-50/80 border border-rose-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <p className="text-xs font-semibold text-rose-900">
                  {stats.failed} post(s) paused due to simulated token/media checks.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const failed = posts.find((p) => p.status === 'failed');
                    if (failed) retryFailedPost(failed.id);
                  }}
                  className="px-3 py-1.5 rounded-full bg-white border border-rose-200 text-[11px] font-bold text-rose-700 hover:bg-rose-100"
                >
                  Quick Retry 1st
                </button>
                <Link
                  to="/queue?tab=failed"
                  className="px-3 py-1.5 rounded-full bg-rose-600 text-white text-[11px] font-bold hover:bg-rose-700"
                >
                  Inspect Queue
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity Feed */}
        <div className="lg:col-span-5 sociafy-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-[15.5px] font-bold text-[#18181B]">Recent Activity</h2>
              <p className="text-xs text-[#71717A] mt-0.5">Live workspace audit trail</p>
            </div>
            <div className="flex items-center gap-1 bg-[#F6F6F7] p-1 rounded-full border border-[#ECEAE8]">
              {[
                { id: 'all', label: 'All' },
                { id: 'published', label: 'Sent' },
                { id: 'scheduled', label: 'Queued' },
                { id: 'failed', label: 'Alerts' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActivityFilter(f.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                    activityFilter === f.id
                      ? 'bg-white text-[#18181B] shadow-2xs'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredActivities.length === 0 ? (
            <p className="text-xs text-[#8E8E98] text-center py-10">
              No matching activity events in this filter yet.
            </p>
          ) : (
            <div className="space-y-3">
              {filteredActivities.slice(0, 5).map((item) => {
                const dotColor =
                  item.type === 'failed'
                    ? 'bg-rose-500'
                    : item.type === 'published'
                    ? 'bg-[#22A958]'
                    : item.type === 'scheduled'
                    ? 'bg-[#F98748]'
                    : 'bg-[#38B6FF]';

                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-[#FAF9F7] border border-[#EFECE9]"
                  >
                    <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${dotColor}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-[#18181B] truncate">{item.title}</p>
                        <span className="text-[10.5px] text-[#8E8E98] shrink-0">{item.time}</span>
                      </div>
                      <p className="text-[11.5px] text-[#52525B] mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
