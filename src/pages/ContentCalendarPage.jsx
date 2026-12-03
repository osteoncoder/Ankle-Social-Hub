import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Clock,
  Flame,
  Edit3,
} from 'lucide-react';
import { useHub } from '../context/HubContext';
import { PLATFORM_META } from '../data/mockData';
import { PlatformBadge, PlatformGlyph } from '../components/common/PlatformIcon';
import Modal from '../components/common/Modal';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_HOURS = [8, 10, 12, 14, 15, 16, 18, 19, 20];

function toDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function ContentCalendarPage() {
  const { posts, reschedulePost, setComposerSeed } = useHub();
  const navigate = useNavigate();

  // Anchor default to 2026-12-03 (today's workspace date)
  const [cursorDate, setCursorDate] = useState(() => new Date(2026, 11, 3));
  const [viewMode, setViewMode] = useState('month'); // 'month' | 'week' | 'day'
  const [platformFilter, setPlatformFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [selectedPost, setSelectedPost] = useState(null);
  const [rescheduleValue, setRescheduleValue] = useState('');

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const okPlat = platformFilter === 'all' || p.platforms.includes(platformFilter);
      const okStatus = statusFilter === 'all' || p.status === statusFilter;
      return okPlat && okStatus;
    });
  }, [posts, platformFilter, statusFilter]);

  const postsByDate = useMemo(() => {
    const map = {};
    filteredPosts.forEach((p) => {
      if (!p.scheduledAt) return;
      const d = new Date(p.scheduledAt);
      if (Number.isNaN(d.getTime())) return;
      const key = toDateKey(d);
      if (!map[key]) map[key] = [];
      map[key].push(p);
    });
    Object.values(map).forEach((arr) =>
      arr.sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
    );
    return map;
  }, [filteredPosts]);

  // Month grid cells (42 cells / 6 weeks)
  const monthCells = useMemo(() => {
    const year = cursorDate.getFullYear();
    const month = cursorDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const gridStart = new Date(year, month, 1 - startOffset);

    return Array.from({ length: 42 }).map((_, idx) => {
      const cellDate = new Date(
        gridStart.getFullYear(),
        gridStart.getMonth(),
        gridStart.getDate() + idx
      );
      return {
        date: cellDate,
        key: toDateKey(cellDate),
        inCurrentMonth: cellDate.getMonth() === month,
      };
    });
  }, [cursorDate]);

  // Week 7 days starting Sunday
  const weekDays = useMemo(() => {
    const start = new Date(cursorDate);
    start.setDate(cursorDate.getDate() - cursorDate.getDay());
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      return { date: d, key: toDateKey(d) };
    });
  }, [cursorDate]);

  const navigatePeriod = (dir) => {
    const next = new Date(cursorDate);
    if (viewMode === 'month') {
      next.setMonth(next.getMonth() + dir);
    } else if (viewMode === 'week') {
      next.setDate(next.getDate() + dir * 7);
    } else {
      next.setDate(next.getDate() + dir);
    }
    setCursorDate(next);
  };

  const periodHeading = useMemo(() => {
    if (viewMode === 'month') {
      return cursorDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }
    if (viewMode === 'week') {
      const first = weekDays[0].date;
      const last = weekDays[6].date;
      return `${first.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${last.toLocaleDateString(
        'en-US',
        { month: 'short', day: 'numeric', year: 'numeric' }
      )}`;
    }
    return cursorDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }, [cursorDate, viewMode, weekDays]);

  const openNewSlot = (dateKey, hour = 18) => {
    const hh = String(hour).padStart(2, '0');
    setComposerSeed({
      id: null,
      title: '',
      caption: '',
      hashtags: ['#AnkleGaming'],
      platforms: ['instagram', 'x'],
      scheduledAt: `${dateKey}T${hh}:00`,
      media: null,
    });
    navigate('/create-post');
  };

  const inspectPost = (post) => {
    setSelectedPost(post);
    setRescheduleValue(post.scheduledAt ? post.scheduledAt.slice(0, 16) : '2026-12-05T18:00');
  };

  const statusTone = (status) => {
    if (status === 'published') return 'bg-[#EAFBF0] text-[#15803D] border-[#C6F1D6]';
    if (status === 'failed') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (status === 'draft') return 'bg-[#F4F4F5] text-[#52525B] border-[#E4E4E7]';
    return 'bg-[#FFF2EA] text-[#C2410C] border-[#FDD8C2]';
  };

  const todayKey = '2026-12-03';

  return (
    <div className="space-y-6 animate-fadeUp">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight">
            Content Calendar
          </h1>
          <p className="text-sm text-[#71717A] mt-0.5">
            Plan campaigns visually across Month, Week, and Day views with instant slot scheduling.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openNewSlot(toDateKey(cursorDate), 18)}
          className="btn-coral px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Schedule Post
        </button>
      </div>

      {/* Controls Bar: Period Nav + View Switcher + Platform/Status Filters */}
      <div className="sociafy-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        {/* Left: Prev / Next / Today + Heading */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="inline-flex items-center rounded-full bg-[#F6F6F7] border border-[#ECEAE8] p-1">
            <button
              type="button"
              onClick={() => navigatePeriod(-1)}
              className="w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-[#3F3F46]"
              aria-label="Previous period"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCursorDate(new Date(2026, 11, 3))}
              className="px-3 py-1 text-xs font-bold text-[#18181B] hover:bg-white rounded-full"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => navigatePeriod(1)}
              className="w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-[#3F3F46]"
              aria-label="Next period"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-base sm:text-lg font-extrabold text-[#18181B] tracking-tight ml-1">
            {periodHeading}
          </h2>
        </div>

        {/* Right: Filters + Month/Week/Day Tabs */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="px-3.5 py-2 rounded-full bg-[#F6F6F7] border border-[#ECEAE8] text-xs font-bold text-[#3F3F46] focus:outline-none"
          >
            <option value="all">All 5 Platforms</option>
            {Object.values(PLATFORM_META).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 rounded-full bg-[#F6F6F7] border border-[#ECEAE8] text-xs font-bold text-[#3F3F46] focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
            <option value="failed">Failed</option>
          </select>

          <div className="inline-flex items-center bg-[#F6F6F7] p-1 rounded-full border border-[#ECEAE8]">
            {[
              { id: 'month', label: 'Month' },
              { id: 'week', label: 'Week' },
              { id: 'day', label: 'Day' },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setViewMode(v.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  viewMode === v.id
                    ? 'bg-[#F98748] text-white shadow-xs'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Status Legend */}
      <div className="flex flex-wrap items-center gap-4 px-1 text-xs font-semibold text-[#71717A]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F98748]" /> Scheduled
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#22A958]" /> Published
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" /> Draft
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Failed Alert
        </span>
      </div>

      {/* 1. MONTH VIEW */}
      {viewMode === 'month' && (
        <div className="sociafy-card overflow-hidden">
          <div className="grid grid-cols-7 border-b border-[#EFECE9] bg-[#FAF9F7]">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="py-3 text-center text-xs font-bold uppercase tracking-wider text-[#71717A]"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-7 divide-y sm:divide-y-0 bg-[#EFECE9] gap-px">
            {monthCells.map((cell) => {
              const dayPosts = postsByDate[cell.key] || [];
              const isToday = cell.key === todayKey;

              return (
                <div
                  key={cell.key}
                  className={`min-h-[118px] p-2.5 flex flex-col justify-between transition-colors group ${
                    cell.inCurrentMonth ? 'bg-white' : 'bg-[#FAF9F7]/90 text-[#A1A1AA]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setCursorDate(cell.date);
                          setViewMode('day');
                        }}
                        className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                          isToday
                            ? 'bg-[#F98748] text-white shadow-xs'
                            : 'hover:bg-[#F6F6F7] text-inherit'
                        }`}
                        title="Inspect day timeline"
                      >
                        {cell.date.getDate()}
                      </button>

                      <button
                        type="button"
                        onClick={() => openNewSlot(cell.key, 18)}
                        className="opacity-100 sm:opacity-0 group-hover:opacity-100 w-6 h-6 rounded-full bg-[#FAF9F7] hover:bg-[#FFF2EA] text-[#71717A] hover:text-[#F98748] flex items-center justify-center transition-all"
                        title={`Schedule post on ${cell.key}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      {dayPosts.slice(0, 3).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => inspectPost(p)}
                          className={`w-full text-left px-2 py-1 rounded-lg border text-[11px] font-semibold truncate flex items-center gap-1.5 hover:brightness-95 transition-all ${statusTone(
                            p.status
                          )}`}
                        >
                          <PlatformGlyph platform={p.platforms[0]} className="w-3 h-3 shrink-0" />
                          <span className="truncate">{p.title}</span>
                        </button>
                      ))}
                      {dayPosts.length > 3 && (
                        <button
                          type="button"
                          onClick={() => {
                            setCursorDate(cell.date);
                            setViewMode('day');
                          }}
                          className="text-[10.5px] font-bold text-[#F98748] pl-1 hover:underline"
                        >
                          +{dayPosts.length - 3} more
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. WEEK VIEW */}
      {viewMode === 'week' && (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {weekDays.map(({ date, key }) => {
            const items = postsByDate[key] || [];
            const isToday = key === todayKey;

            return (
              <div
                key={key}
                className={`sociafy-card p-3.5 flex flex-col justify-between min-h-[300px] ${
                  isToday ? 'ring-2 ring-[#F98748]/35' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#F2EFEA]">
                    <div>
                      <p className="text-[11px] font-bold uppercase text-[#8E8E98]">
                        {date.toLocaleDateString('en-US', { weekday: 'short' })}
                      </p>
                      <p
                        className={`text-base font-extrabold ${
                          isToday ? 'text-[#F98748]' : 'text-[#18181B]'
                        }`}
                      >
                        {date.getDate()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openNewSlot(key, 18)}
                      className="w-7 h-7 rounded-full bg-[#F6F6F7] hover:bg-[#FFF2EA] text-[#52525B] hover:text-[#F98748] flex items-center justify-center"
                      title="Add post"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {items.length === 0 ? (
                      <p className="text-[11px] text-[#A1A1AA] py-6 text-center">Open slot</p>
                    ) : (
                      items.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => inspectPost(p)}
                          className="w-full text-left p-2.5 rounded-xl bg-[#FAF9F7] hover:bg-[#FFF5EE] border border-[#ECE8E3] space-y-1.5 transition-all"
                        >
                          {p.media && (
                            <img
                              src={p.media.url}
                              alt={p.title}
                              className="w-full h-16 rounded-lg object-cover"
                            />
                          )}
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[10px] font-bold text-[#F98748]">
                              {new Date(p.scheduledAt).toLocaleTimeString('en-US', {
                                hour: 'numeric',
                                minute: '2-digit',
                              })}
                            </span>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold border ${statusTone(
                                p.status
                              )}`}
                            >
                              {p.status}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-[#18181B] line-clamp-2">{p.title}</p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 3. DAY VIEW */}
      {viewMode === 'day' && (
        <div className="sociafy-card divide-y divide-[#F2EFEA]">
          {DAY_HOURS.map((hour) => {
            const key = toDateKey(cursorDate);
            const dayList = postsByDate[key] || [];
            const matching = dayList.filter((p) => {
              const h = new Date(p.scheduledAt).getHours();
              return h === hour || h === hour + 1;
            });
            const isPeak = hour === 12 || hour === 18;
            const formattedHour =
              hour === 12 ? '12:00 PM' : hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`;

            return (
              <div
                key={hour}
                className="p-4 flex flex-col sm:flex-row sm:items-start gap-4 hover:bg-[#FAF9F7]/70 transition-colors"
              >
                <div className="w-32 shrink-0 flex items-center sm:flex-col sm:items-start justify-between gap-1">
                  <span className="text-xs font-extrabold text-[#18181B]">{formattedHour}</span>
                  {isPeak && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF2EA] text-[#EA6A24]">
                      <Flame className="w-3 h-3" /> Peak Slot
                    </span>
                  )}
                </div>

                <div className="flex-1 space-y-2.5">
                  {matching.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => inspectPost(p)}
                      className="cursor-pointer p-3.5 rounded-2xl bg-white border border-[#EAE6E1] shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#F98748]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {p.media && (
                          <img
                            src={p.media.url}
                            alt={p.title}
                            className="w-16 h-12 rounded-xl object-cover shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#18181B] truncate">{p.title}</p>
                          <p className="text-[11.5px] text-[#52525B] truncate mt-0.5">{p.caption}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {p.platforms.map((pl) => (
                          <PlatformBadge key={pl} platform={pl} compact />
                        ))}
                      </div>
                    </div>
                  ))}

                  {matching.length === 0 && (
                    <button
                      type="button"
                      onClick={() => openNewSlot(key, hour)}
                      className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#E2DFDA] text-xs font-semibold text-[#8E8E98] hover:text-[#F98748] hover:border-[#F98748] text-left transition-colors"
                    >
                      + Click to schedule post at {formattedHour}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Post Detail & Quick Reschedule Modal */}
      <Modal
        isOpen={Boolean(selectedPost)}
        onClose={() => setSelectedPost(null)}
        title={selectedPost?.title || 'Post Details'}
        subtitle="Inspect post details, reschedule slot, or open in full composer"
        footer={
          selectedPost && (
            <>
              <button
                type="button"
                onClick={() => {
                  const target = selectedPost;
                  setSelectedPost(null);
                  setComposerSeed(target);
                  navigate('/create-post');
                }}
                className="btn-soft px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit in Composer
              </button>
              <button
                type="button"
                onClick={() => {
                  reschedulePost(selectedPost.id, `${rescheduleValue}:00`);
                  setSelectedPost(null);
                }}
                className="btn-coral px-5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <CalendarIcon className="w-3.5 h-3.5" />
                Save New Time
              </button>
            </>
          )
        }
      >
        {selectedPost && (
          <div className="space-y-4">
            {selectedPost.media && (
              <img
                src={selectedPost.media.url}
                alt={selectedPost.title}
                className="w-full h-44 rounded-2xl object-cover border border-[#ECE8E3]"
              />
            )}

            <div className="flex flex-wrap gap-1.5">
              {selectedPost.platforms.map((pl) => (
                <PlatformBadge key={pl} platform={pl} />
              ))}
            </div>

            <p className="text-xs text-[#27272A] leading-relaxed bg-[#FAF9F7] p-3.5 rounded-xl border border-[#EFECE9]">
              {selectedPost.caption}
            </p>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F98748]" />
                Quick Reschedule Date &amp; Time
              </label>
              <input
                type="datetime-local"
                value={rescheduleValue}
                onChange={(e) => setRescheduleValue(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-bold"
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
