import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Download,
  Share2,
  Users,
  Heart,
  Eye,
  LayoutGrid,
  MoreHorizontal,
  Copy,
  Check,
  CalendarPlus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  LabelList,
} from 'recharts';
import {
  ANALYTICS_DATASETS,
  AUDIENCE_INSIGHTS_BY_PERIOD,
  SENTIMENT_DATA,
  PLATFORM_PERFORMANCE_ROWS,
  OPTIMAL_POSTING_HEATMAP,
  HEATMAP_HOURS,
} from '../data/mockData';
import { useHub } from '../context/HubContext';
import { PlatformSolidPill } from '../components/common/PlatformIcon';
import { KpiGridSkeleton, ChartCardSkeleton } from '../components/common/Skeleton';
import Modal from '../components/common/Modal';

function GrowthTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  return (
    <div className="bg-white rounded-2xl border border-[#ECE8E3] shadow-floatTip px-4 py-3 text-xs min-w-[148px]">
      <p className="font-extrabold text-[#18181B] mb-1.5">{label}</p>
      <div className="flex items-center justify-between gap-3 text-[#52525B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#FBC29B]" />
          Gained
        </span>
        <strong className="text-[#18181B]">{item?.gained?.toLocaleString()}</strong>
      </div>
      <div className="flex items-center justify-between gap-3 text-[#52525B] mt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#F98748]" />
          Churned
        </span>
        <strong className="text-[#18181B]">{item?.lost?.toLocaleString()}</strong>
      </div>
    </div>
  );
}

const HEATMAP_SHADES = {
  1: 'bg-[#FDEEE6] hover:bg-[#FCDFD0]',
  2: 'bg-[#FCD9C5] hover:bg-[#FBC8AC]',
  3: 'bg-[#FABFA0] hover:bg-[#F9AE87]',
  4: 'bg-[#FA9F70] hover:bg-[#F98F59]',
  5: 'bg-[#F98748] hover:bg-[#EC7331] text-white',
};

export default function AnalyticsPage() {
  const { isLoadingSkeleton, addToast, setComposerSeed } = useHub();
  const navigate = useNavigate();

  const [growthRange, setGrowthRange] = useState('6m');
  const [insightPeriod, setInsightPeriod] = useState('Week');
  const [tablePeriod, setTablePeriod] = useState('This Month');
  const [heatmapFilter, setHeatmapFilter] = useState('All Channels');
  const [hoveredCell, setHoveredCell] = useState({ day: 'Thu', hour: '6pm', score: 5 });

  const [shareOpen, setShareOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [sentimentMenu, setSentimentMenu] = useState(false);

  const currentDataset = ANALYTICS_DATASETS[growthRange] || ANALYTICS_DATASETS['6m'];
  const insightBars = AUDIENCE_INSIGHTS_BY_PERIOD[insightPeriod] || AUDIENCE_INSIGHTS_BY_PERIOD.Week;

  const handleExportCsv = () => {
    const headers = ['Platform', 'Followers', 'Engagement', 'Reach', 'Impressions', 'Growth'];
    const rows = PLATFORM_PERFORMANCE_ROWS.map((r) => [
      r.platform.toUpperCase(),
      r.followers,
      r.engagement,
      r.reach,
      r.impressions,
      r.growth,
    ]);
    const csvContent = [headers, ...rows].map((e) => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ankle-social-hub-analytics-${growthRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    addToast('Analytics CSV Exported', 'Downloaded platform performance metrics to your device.');
  };

  const copyShareUrl = () => {
    const shareUrl = `${window.location.origin}/analytics?view=${growthRange}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopiedLink(true);
    addToast('Snapshot Link Copied', 'Demo report URL copied to clipboard.');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeUp">
      {/* Header Row — Faithful to Pinterest Reference */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight">
            Social Media Analytics
          </h1>
          <p className="text-sm text-[#71717A] mt-0.5">
            Track performance, engagement, and growth across all your Ankle Gaming social platforms in one place.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleExportCsv}
            className="btn-soft px-4 py-2.5 text-xs font-bold inline-flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="btn-coral px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
        </div>
      </div>

      {/* Row 1: 4 Signature KPI Cards */}
      {isLoadingSkeleton ? (
        <KpiGridSkeleton count={4} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            {
              title: 'Total Followers',
              metric: currentDataset.kpis.followers,
              icon: Users,
              badgeBg: 'bg-gradient-to-br from-[#F472D0] to-[#E860F0]',
              featured: true,
            },
            {
              title: 'Total Engagement',
              metric: currentDataset.kpis.engagement,
              icon: Heart,
              badgeBg: 'bg-gradient-to-br from-[#958FF8] to-[#6366F1]',
            },
            {
              title: 'Total Reach',
              metric: currentDataset.kpis.reach,
              icon: Eye,
              badgeBg: 'bg-gradient-to-br from-[#A1E473] to-[#4ADE80]',
            },
            {
              title: 'Total Impressions',
              metric: currentDataset.kpis.impressions,
              icon: LayoutGrid,
              badgeBg: 'bg-gradient-to-br from-[#FB7185] to-[#F472B6]',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`rounded-[18px] p-5 sociafy-card-hover transition-all ${
                  card.featured ? 'kpi-card-featured' : 'sociafy-card'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#3F3F46]">{card.title}</span>
                  <span
                    className={`w-9 h-9 rounded-full text-white flex items-center justify-center shadow-xs ${card.badgeBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="text-[28px] font-extrabold tracking-tight text-[#18181B]">
                    {card.metric.value}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#EAFBF0] text-[#1E9E52]">
                    ↗ {card.metric.change}
                  </span>
                </div>
                <p className="text-[11px] text-[#8E8E98] mt-1">{card.metric.sub}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Row 2: Audience Growth Trend + Audience Insights + Audience Sentiment */}
      {isLoadingSkeleton ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <ChartCardSkeleton />
          <ChartCardSkeleton />
          <ChartCardSkeleton />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 1. Audience Growth Trend */}
          <div className="lg:col-span-4 sociafy-card p-5">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-[15px] font-bold text-[#18181B]">Audience Growth Trend</h2>
              <select
                value={growthRange}
                onChange={(e) => setGrowthRange(e.target.value)}
                className="px-3 py-1 rounded-full bg-[#F6F6F7] border border-[#ECEAE8] text-xs font-semibold text-[#3F3F46] focus:outline-none"
              >
                <option value="6m">6 Month</option>
                <option value="12m">12 Month</option>
                <option value="30d">30 Days</option>
              </select>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={currentDataset.growthTrend} barSize={28}>
                  <XAxis
                    dataKey="period"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#71717A', fontSize: 11.5 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    width={36}
                    tick={{ fill: '#8E8E98', fontSize: 11 }}
                  />
                  <Tooltip content={<GrowthTooltip />} cursor={{ fill: 'transparent' }} />
                  <Bar
                    dataKey="gained"
                    radius={[10, 10, 10, 10]}
                    background={{ fill: '#F4F3F1', radius: 10 }}
                  >
                    {currentDataset.growthTrend.map((entry) => (
                      <Cell
                        key={entry.period}
                        fill={entry.highlight ? '#F98748' : '#E9E7E4'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 2. Audience Insights */}
          <div className="lg:col-span-4 sociafy-card p-5">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-[15px] font-bold text-[#18181B]">Audience Insights</h2>
              <select
                value={insightPeriod}
                onChange={(e) => setInsightPeriod(e.target.value)}
                className="px-3 py-1 rounded-full bg-[#F6F6F7] border border-[#ECEAE8] text-xs font-semibold text-[#3F3F46] focus:outline-none"
              >
                <option value="Week">Week</option>
                <option value="Month">Month</option>
                <option value="Quarter">Quarter</option>
              </select>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={insightBars} barSize={44} margin={{ top: 20 }}>
                  <XAxis
                    dataKey="group"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#71717A', fontSize: 11.5 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    width={28}
                    domain={[0, 60]}
                    tick={{ fill: '#8E8E98', fontSize: 11 }}
                  />
                  <Tooltip
                    formatter={(v) => [`${v}%`, 'Audience Share']}
                    contentStyle={{
                      borderRadius: '14px',
                      border: '1px solid #ECE8E3',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="share" radius={[10, 10, 8, 8]}>
                    {insightBars.map((entry) => (
                      <Cell key={entry.group} fill={entry.fill} />
                    ))}
                    <LabelList
                      dataKey="share"
                      position="top"
                      formatter={(v) => `${v}%`}
                      style={{ fill: '#18181B', fontSize: 11.5, fontWeight: 700 }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3. Audience Sentiment Donut */}
          <div className="lg:col-span-4 sociafy-card p-5 relative">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-bold text-[#18181B]">Audience Sentiment</h2>
              <button
                type="button"
                onClick={() => setSentimentMenu((v) => !v)}
                className="w-8 h-8 rounded-full bg-[#F6F6F7] hover:bg-[#ECECEE] flex items-center justify-center text-[#52525B]"
                aria-label="Sentiment options"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            {sentimentMenu && (
              <div className="absolute right-5 top-14 z-20 bg-white rounded-xl border border-[#ECE8E3] shadow-floatTip p-1.5 w-48">
                <button
                  type="button"
                  onClick={() => {
                    setSentimentMenu(false);
                    handleExportCsv();
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#FAF9F7]"
                >
                  Export Sentiment CSV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSentimentMenu(false);
                    addToast('Sentiment Refreshed', 'Analyzed 4,820 demo community comments.');
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#FAF9F7]"
                >
                  Recalculate Demo Sample
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 pt-2">
              <div className="sm:col-span-6 h-48 relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={SENTIMENT_DATA}
                      dataKey="value"
                      innerRadius={52}
                      outerRadius={74}
                      paddingAngle={4}
                      cornerRadius={8}
                      stroke="none"
                    >
                      {SENTIMENT_DATA.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(v) => [`${v}%`, 'Share']}
                      contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xl font-extrabold text-[#18181B]">100%</span>
                  <span className="text-[11px] font-medium text-[#8E8E98]">Total</span>
                </div>
              </div>

              <div className="sm:col-span-6 space-y-3 pl-1">
                {SENTIMENT_DATA.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center gap-2 text-[11.5px] text-[#71717A]">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="truncate">{s.name}</span>
                    </div>
                    <p className="text-base font-extrabold text-[#18181B] pl-4 mt-0.5">
                      {s.value}%
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Row 3: Platform Performance Overview Table + Optimal Posting Time Heatmap */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Platform Performance Overview */}
        <div className="xl:col-span-7 sociafy-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-[15.5px] font-bold text-[#18181B]">
              Platform Performance Overview
            </h2>
            <select
              value={tablePeriod}
              onChange={(e) => setTablePeriod(e.target.value)}
              className="px-3.5 py-1.5 rounded-full bg-[#F6F6F7] border border-[#ECEAE8] text-xs font-semibold text-[#3F3F46] focus:outline-none"
            >
              <option value="This Month">This Month</option>
              <option value="Last 90 Days">Last 90 Days</option>
              <option value="Year to Date">Year to Date</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9F7] text-[11.5px] font-bold text-[#71717A]">
                  <th className="py-2.5 px-3 rounded-l-xl">Platform</th>
                  <th className="py-2.5 px-3">Followers</th>
                  <th className="py-2.5 px-3">Engagement</th>
                  <th className="py-2.5 px-3">Reach</th>
                  <th className="py-2.5 px-3">Impressions</th>
                  <th className="py-2.5 px-3 rounded-r-xl text-right">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F1EE] text-xs">
                {PLATFORM_PERFORMANCE_ROWS.map((row) => (
                  <tr
                    key={row.platform}
                    className="hover:bg-[#FAF9F7]/80 transition-colors"
                  >
                    <td className="py-3.5 px-3">
                      <PlatformSolidPill platform={row.platform} size="sm" />
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-[#3F3F46]">{row.followers}</td>
                    <td className="py-3.5 px-3 font-semibold text-[#3F3F46]">{row.engagement}</td>
                    <td className="py-3.5 px-3 font-semibold text-[#3F3F46]">{row.reach}</td>
                    <td className="py-3.5 px-3 font-semibold text-[#3F3F46]">{row.impressions}</td>
                    <td className="py-3.5 px-3 text-right font-bold text-[#1E9E52]">
                      ↗ {row.growth}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Optimal Posting Time Heatmap */}
        <div className="xl:col-span-5 sociafy-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-[15.5px] font-bold text-[#18181B]">Optimal Posting Time</h2>
              <select
                value={heatmapFilter}
                onChange={(e) => setHeatmapFilter(e.target.value)}
                className="px-3 py-1.5 rounded-full bg-[#F6F6F7] border border-[#ECEAE8] text-xs font-semibold text-[#3F3F46] focus:outline-none"
              >
                <option value="All Channels">All Channels</option>
                <option value="Instagram">Instagram</option>
                <option value="X (Twitter)">X (Twitter)</option>
                <option value="LinkedIn">LinkedIn</option>
              </select>
            </div>

            {/* Heatmap Matrix */}
            <div className="space-y-1.5">
              {OPTIMAL_POSTING_HEATMAP.map((row) => (
                <div key={row.day} className="grid grid-cols-9 items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-[#71717A]">{row.day}</span>
                  {row.slots.map((score, idx) => {
                    const hr = HEATMAP_HOURS[idx];
                    const isSelected =
                      hoveredCell?.day === row.day && hoveredCell?.hour === hr;
                    return (
                      <button
                        key={`${row.day}-${hr}`}
                        type="button"
                        onMouseEnter={() => setHoveredCell({ day: row.day, hour: hr, score })}
                        onClick={() => setHoveredCell({ day: row.day, hour: hr, score })}
                        className={`h-6 rounded-md transition-all ${HEATMAP_SHADES[score]} ${
                          isSelected ? 'ring-2 ring-[#18181B]/40 scale-105' : ''
                        }`}
                        title={`${row.day} ${hr} · Intensity ${score}/5`}
                      />
                    );
                  })}
                </div>
              ))}

              {/* X-Axis Hour Labels */}
              <div className="grid grid-cols-9 items-center gap-1.5 pt-1">
                <span />
                {HEATMAP_HOURS.map((hr) => (
                  <span
                    key={hr}
                    className="text-[10px] font-medium text-[#8E8E98] text-center"
                  >
                    {hr}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Selected Slot Action Strip */}
          <div className="mt-4 pt-3 border-t border-[#F3F0EC] flex items-center justify-between gap-2">
            <div className="text-xs">
              <span className="text-[#71717A]">Selected slot: </span>
              <strong className="text-[#18181B]">
                {hoveredCell.day} · {hoveredCell.hour}
              </strong>{' '}
              <span className="text-[#F98748] font-bold">
                ({hoveredCell.score * 20}% engagement index)
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setComposerSeed({
                  id: null,
                  title: `Peak Slot Campaign (${hoveredCell.day} ${hoveredCell.hour})`,
                  caption: '',
                  hashtags: ['#AnkleGaming'],
                  platforms: ['instagram', 'x'],
                  scheduledAt: '2026-12-05T18:00',
                });
                navigate('/create-post');
              }}
              className="btn-soft px-3 py-1.5 text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
            >
              <CalendarPlus className="w-3.5 h-3.5 text-[#F98748]" />
              Queue Slot
            </button>
          </div>
        </div>
      </div>

      {/* Share Analytics Snapshot Modal */}
      <Modal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title="Share Analytics Report"
        subtitle="Generate a read-only Ankle Social Hub report link or export CSV for stakeholders"
        footer={
          <button
            type="button"
            onClick={() => setShareOpen(false)}
            className="btn-coral px-5 py-2 text-xs font-bold"
          >
            Done
          </button>
        }
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl promo-aurora-card">
            <p className="text-xs font-extrabold text-[#18181B]">
              Ankle Gaming · {currentDataset.label} Performance Summary
            </p>
            <p className="text-[11.5px] text-[#52525B] mt-1">
              132,540 Followers · {currentDataset.kpis.reach.value} Reach · 72% Positive Sentiment
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
              Shareable Demo Snapshot Link
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={`${window.location.origin}/analytics?view=${growthRange}`}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-medium text-[#52525B]"
              />
              <button
                type="button"
                onClick={copyShareUrl}
                className="btn-soft px-4 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-[#1E9E52]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedLink ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
