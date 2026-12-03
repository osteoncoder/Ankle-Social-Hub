import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  CalendarDays,
  BarChart3,
  Layers,
  PenSquare,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Zap,
  Menu,
  X,
  TrendingUp,
  Users,
  Eye,
  Heart,
} from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import { PlatformCircleIcon, PlatformSolidPill } from '../components/common/PlatformIcon';
import { PLATFORM_META } from '../data/mockData';

const HERO_TABS = [
  { id: 'analytics', label: 'Analytics Overview' },
  { id: 'queue', label: 'Publishing Queue' },
  { id: 'composer', label: 'Smart Composer' },
];

const FEATURES = [
  {
    icon: PenSquare,
    badge: 'Composer',
    color: 'bg-[#FFF1E8] text-[#F98748]',
    title: 'Craft Once, Customize Everywhere',
    desc: 'Write a master caption with hashtags and media, then fine-tune Instagram Reels, X threads, LinkedIn updates, and Google Business offers side by side.',
  },
  {
    icon: CalendarDays,
    badge: 'Calendar',
    color: 'bg-[#FDF0FE] text-[#D946EF]',
    title: 'Month, Week & Day Visual Calendar',
    desc: 'Spot content gaps at a glance, filter by channel or campaign status, and schedule directly onto any open slot.',
  },
  {
    icon: Layers,
    badge: 'Queue Engine',
    color: 'bg-[#EAF7FF] text-[#0284C7]',
    title: 'Buffer-Inspired Publishing Queue',
    desc: 'Manage Scheduled, Drafts, Published, and Failed posts in one calm queue—with instant reschedule and one-click retry controls.',
  },
  {
    icon: BarChart3,
    badge: 'Insights',
    color: 'bg-[#EAFBF0] text-[#16A34A]',
    title: 'Unified Reach, Sentiment & Heatmaps',
    desc: 'Compare follower growth, comment sentiment, and optimal posting windows across all five social networks with one-click CSV export.',
  },
  {
    icon: Clock,
    badge: 'Peak Timing',
    color: 'bg-[#FFF7ED] text-[#EA580C]',
    title: 'Optimal Posting Time Matrix',
    desc: 'Data-backed hourly heatmaps highlight when your gaming community, B2B followers, and local customers engage most.',
  },
  {
    icon: ShieldCheck,
    badge: 'Architecture',
    color: 'bg-[#F3F4F6] text-[#27272A]',
    title: 'Clean Frontend, Ready for OAuth APIs',
    desc: 'Modular React state & service boundaries designed for seamless future backend, database, and real platform OAuth integration.',
  },
];

const HOW_STEPS = [
  {
    step: '01',
    title: 'Connect Your Brand Channels',
    desc: 'Link Instagram, Facebook, LinkedIn, X, and Google Business Profile cards and set default daily publishing windows.',
    link: '/channels',
    cta: 'Explore Channels',
  },
  {
    step: '02',
    title: 'Compose & Preview Live',
    desc: 'Upload campaign visuals or video reels, add curated hashtag groups, and inspect native platform previews before queuing.',
    link: '/create-post',
    cta: 'Try Composer',
  },
  {
    step: '03',
    title: 'Schedule, Publish & Analyze',
    desc: 'Fill your visual calendar, monitor queue health, and track cross-channel reach, impressions, and audience sentiment.',
    link: '/analytics',
    cta: 'View Analytics',
  },
];

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [previewTab, setPreviewTab] = useState('analytics');

  return (
    <div className="min-h-screen hero-aurora-bg text-[#18181B]">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF9F7]/85 backdrop-blur-md border-b border-[#EFECE9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <BrandLogo to="/" size="md" showProductTag />

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#52525B]">
            <a href="#preview" className="hover:text-[#18181B] transition-colors">
              Product Preview
            </a>
            <a href="#features" className="hover:text-[#18181B] transition-colors">
              Features
            </a>
            <a href="#platforms" className="hover:text-[#18181B] transition-colors">
              Platforms
            </a>
            <a href="#how-it-works" className="hover:text-[#18181B] transition-colors">
              How It Works
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <Link to="/login" className="btn-soft px-4 py-2 text-xs font-bold">
              Log in
            </Link>
            <Link to="/register" className="btn-soft px-4 py-2 text-xs font-bold">
              Sign up
            </Link>
            <Link
              to="/dashboard"
              className="btn-coral px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
            >
              Open App Hub
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            className="md:hidden w-10 h-10 rounded-full bg-white border border-[#ECEAE8] flex items-center justify-center text-[#18181B]"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenu && (
          <div className="md:hidden bg-white border-b border-[#EFECE9] px-4 py-4 space-y-3 animate-fadeUp">
            <div className="flex flex-col gap-2 text-sm font-semibold text-[#3F3F46]">
              <a href="#preview" onClick={() => setMobileMenu(false)} className="py-1.5">
                Product Preview
              </a>
              <a href="#features" onClick={() => setMobileMenu(false)} className="py-1.5">
                Features
              </a>
              <a href="#platforms" onClick={() => setMobileMenu(false)} className="py-1.5">
                Supported Platforms
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenu(false)} className="py-1.5">
                How It Works
              </a>
            </div>
            <div className="pt-2 border-t border-[#F2EFEA] grid grid-cols-2 gap-2">
              <Link to="/login" className="btn-soft py-2.5 text-center text-xs font-bold">
                Log in
              </Link>
              <Link to="/register" className="btn-soft py-2.5 text-center text-xs font-bold">
                Register
              </Link>
              <Link
                to="/dashboard"
                className="col-span-2 btn-coral py-2.5 text-center text-xs font-bold"
              >
                Launch Dashboard Demo
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-20">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#ECE8E3] shadow-2xs mb-6">
            <span className="w-2 h-2 rounded-full bg-[#F98748]" />
            <span className="text-xs font-bold text-[#3F3F46]">
              Ankle Social Hub by <span className="text-[#0284C7]">Ankle Gaming</span>
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF1E8] text-[#EA6A24]">
              Interactive Demo
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#18181B] leading-[1.08]">
            Command every social channel with{' '}
            <span className="bg-gradient-to-r from-[#F98748] via-[#E860F0] to-[#38B6FF] bg-clip-text text-transparent">
              effortless clarity.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#52525B] leading-relaxed max-w-2xl mx-auto">
            Plan campaigns, customize posts per network, manage your publishing queue, and track real-time community sentiment across Instagram, Facebook, LinkedIn, X, and Google Business Profile.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/dashboard"
              className="btn-coral px-7 py-3.5 text-sm font-bold inline-flex items-center gap-2"
            >
              Launch Live Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/create-post"
              className="bg-white hover:bg-[#F6F6F7] text-[#18181B] border border-[#E5E1DC] rounded-full px-6 py-3.5 text-sm font-bold shadow-xs inline-flex items-center gap-2 transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#F98748]" />
              Open Post Composer
            </Link>
          </div>

          <p className="mt-4 text-xs text-[#8E8E98]">
            Frontend showcase with interactive realistic Ankle Gaming demo data · Zero setup required
          </p>
        </div>

        {/* Interactive Sociafy-Style Studio Preview Frame */}
        <div id="preview" className="mt-14 scroll-mt-24">
          <div className="bg-white/65 backdrop-blur-md p-2.5 sm:p-4 rounded-[30px] border border-white shadow-shell">
            <div className="bg-[#FDFCFB] rounded-[22px] border border-[#EFECE9] overflow-hidden">
              {/* Mock Window Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#F9F8F6] border-b border-[#EFECE9]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FB7185]" />
                  <span className="w-3 h-3 rounded-full bg-[#FBBF24]" />
                  <span className="w-3 h-3 rounded-full bg-[#4ADE80]" />
                  <span className="ml-2 text-xs font-bold text-[#52525B]">
                    Ankle Social Hub · Studio Workspace Preview
                  </span>
                </div>

                <div className="flex items-center gap-1.5 bg-[#EFECE9]/70 p-1 rounded-full">
                  {HERO_TABS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPreviewTab(t.id)}
                      className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all ${
                        previewTab === t.id
                          ? 'bg-white text-[#18181B] shadow-xs'
                          : 'text-[#71717A] hover:text-[#18181B]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <Link
                  to={
                    previewTab === 'analytics'
                      ? '/analytics'
                      : previewTab === 'queue'
                      ? '/queue'
                      : '/create-post'
                  }
                  className="text-xs font-bold text-[#F98748] hover:underline inline-flex items-center gap-1"
                >
                  Open full page <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Preview Body */}
              <div className="p-5 sm:p-7">
                {previewTab === 'analytics' && (
                  <div className="space-y-5 animate-fadeUp">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {[
                        {
                          label: 'Total Followers',
                          val: '132,540',
                          delta: '+7.8%',
                          icon: Users,
                          badge: 'bg-gradient-to-br from-[#F472D0] to-[#E860F0]',
                          featured: true,
                        },
                        {
                          label: 'Total Engagement',
                          val: '48,920',
                          delta: '+12.1%',
                          icon: Heart,
                          badge: 'bg-gradient-to-br from-[#938DF8] to-[#6366F1]',
                        },
                        {
                          label: 'Total Reach',
                          val: '1.8M',
                          delta: '+10.5%',
                          icon: Eye,
                          badge: 'bg-gradient-to-br from-[#9BE16C] to-[#4ADE80]',
                        },
                        {
                          label: 'Total Impressions',
                          val: '3.2M',
                          delta: '+8.4%',
                          icon: TrendingUp,
                          badge: 'bg-gradient-to-br from-[#FB7185] to-[#F98748]',
                        },
                      ].map((k) => {
                        const Icon = k.icon;
                        return (
                          <div
                            key={k.label}
                            className={`rounded-2xl p-4 border ${
                              k.featured ? 'kpi-card-featured' : 'bg-white border-[#EFECE9]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-[#52525B]">{k.label}</span>
                              <span
                                className={`w-8 h-8 rounded-full text-white flex items-center justify-center ${k.badge}`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                            </div>
                            <div className="mt-4 flex items-baseline gap-2">
                              <span className="text-2xl font-extrabold text-[#18181B]">{k.val}</span>
                              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#EAFBF0] text-[#1E9E52]">
                                ↗ {k.delta}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#8E8E98] mt-1">from last month</p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      <div className="lg:col-span-2 sociafy-card p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-bold text-[#18181B]">
                            Platform Performance Snapshot
                          </h4>
                          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F6F6F7] text-[#52525B]">
                            All 5 Channels Active
                          </span>
                        </div>
                        <div className="space-y-3">
                          {[
                            { p: 'instagram', f: '54.2K', r: '430K', g: '+7.8%' },
                            { p: 'facebook', f: '38.1K', r: '210K', g: '+5.2%' },
                            { p: 'x', f: '22.3K', r: '320K', g: '+8.9%' },
                            { p: 'linkedin', f: '12.9K', r: '125K', g: '+9.4%' },
                            { p: 'gbp', f: '5.04K', r: '94K', g: '+6.7%' },
                          ].map((row) => (
                            <div
                              key={row.p}
                              className="flex items-center justify-between py-2 border-b border-[#F5F3F0] last:border-0 text-xs"
                            >
                              <PlatformSolidPill platform={row.p} size="sm" />
                              <div className="flex items-center gap-6 sm:gap-10">
                                <span className="text-[#52525B] hidden sm:inline">
                                  <strong className="text-[#18181B]">{row.f}</strong> followers
                                </span>
                                <span className="text-[#52525B]">
                                  <strong className="text-[#18181B]">{row.r}</strong> reach
                                </span>
                                <span className="font-bold text-[#1E9E52]">↗ {row.g}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="sociafy-card p-5 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-[#18181B]">Audience Sentiment</h4>
                          <p className="text-xs text-[#71717A] mt-0.5">
                            Community replies across campaigns
                          </p>
                        </div>
                        <div className="my-5 flex items-center justify-center">
                          <div
                            className="w-36 h-36 rounded-full flex items-center justify-center"
                            style={{
                              background:
                                'conic-gradient(#F98748 0% 72%, #6CE079 72% 92%, #38B6FF 92% 100%)',
                            }}
                          >
                            <div className="w-24 h-24 rounded-full bg-white flex flex-col items-center justify-center shadow-inner">
                              <span className="text-xl font-extrabold text-[#18181B]">100%</span>
                              <span className="text-[10px] font-semibold text-[#8E8E98]">Total</span>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center text-xs">
                          <div className="p-2 rounded-xl bg-[#FFF4EC]">
                            <p className="font-extrabold text-[#18181B]">72%</p>
                            <p className="text-[10px] text-[#71717A]">Positive</p>
                          </div>
                          <div className="p-2 rounded-xl bg-[#EAFBF0]">
                            <p className="font-extrabold text-[#18181B]">20%</p>
                            <p className="text-[10px] text-[#71717A]">Neutral</p>
                          </div>
                          <div className="p-2 rounded-xl bg-[#EAF7FF]">
                            <p className="font-extrabold text-[#18181B]">8%</p>
                            <p className="text-[10px] text-[#71717A]">Negative</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {previewTab === 'queue' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fadeUp">
                    {[
                      {
                        status: 'Scheduled · Today 6:00 PM',
                        tone: 'bg-[#EAF7FF] text-[#0284C7]',
                        title: 'Neon Rift Season 04 Global Launch',
                        platforms: ['instagram', 'x', 'facebook'],
                        img: '/demo-media/season-launch.svg',
                      },
                      {
                        status: 'Scheduled · Tomorrow 11:30 AM',
                        tone: 'bg-[#FFF2EA] text-[#EA6A24]',
                        title: 'Dev Log #28 — 120 FPS Engine Patch',
                        platforms: ['linkedin', 'x'],
                        img: '/demo-media/patch-notes.svg',
                      },
                      {
                        status: 'Scheduled · Sat 3:00 PM',
                        tone: 'bg-[#EAFBF0] text-[#15803D]',
                        title: 'Delhi Studio Open House & Playtest',
                        platforms: ['gbp', 'instagram'],
                        img: '/demo-media/studio-behind-scenes.svg',
                      },
                    ].map((card) => (
                      <div key={card.title} className="sociafy-card overflow-hidden">
                        <img src={card.img} alt={card.title} className="w-full h-36 object-cover" />
                        <div className="p-4 space-y-2.5">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${card.tone}`}>
                            {card.status}
                          </span>
                          <h4 className="text-sm font-bold text-[#18181B]">{card.title}</h4>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {card.platforms.map((p) => (
                              <PlatformSolidPill key={p} platform={p} size="sm" />
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {previewTab === 'composer' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 animate-fadeUp">
                    <div className="sociafy-card p-5 space-y-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#F98748]">
                        Multi-Channel Caption &amp; Hashtags
                      </p>
                      <p className="text-sm text-[#27272A] leading-relaxed bg-[#FAF9F7] p-3.5 rounded-xl border border-[#EFECE9]">
                        Season 04: NEON RIFT drops December 12! Squad up for ranked qualifiers, creator co-streams, and launch week drops across all regions.
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {['#AnkleGaming', '#NeonRift', '#Esports', '#DesignYourFuture'].map((h) => (
                          <span
                            key={h}
                            className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EAF7FF] text-[#0369A1]"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="sociafy-card p-5 flex items-center gap-4">
                      <img
                        src="/demo-media/season-launch.svg"
                        alt="Preview"
                        className="w-36 h-28 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <span className="text-[11px] font-bold text-[#1E9E52] bg-[#EAFBF0] px-2.5 py-0.5 rounded-full">
                          Live Preview Ready
                        </span>
                        <h4 className="text-sm font-bold text-[#18181B] mt-2">
                          Tailored for 5 Networks Simultaneously
                        </h4>
                        <p className="text-xs text-[#71717A] mt-1">
                          Auto-validates 280-char X limits, Instagram Reel covers, and Google Business CTA buttons.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Platforms Section */}
      <section id="platforms" className="py-16 bg-white/75 border-y border-[#EFECE9] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F98748]">
              Supported Platforms
            </span>
            <h2 className="text-3xl font-extrabold text-[#18181B] mt-2 tracking-tight">
              Five essential networks, one unified workflow
            </h2>
            <p className="text-sm text-[#52525B] mt-2">
              Purpose-built cards, character counters, and custom fields for every major brand &amp; local discovery channel.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.values(PLATFORM_META).map((plat) => (
              <Link
                to="/channels"
                key={plat.id}
                className="sociafy-card sociafy-card-hover p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <PlatformCircleIcon platform={plat.id} size="lg" />
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAF9F7] border border-[#ECE9E5] text-[#52525B]">
                      {plat.charLimit} chars
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#18181B]">{plat.name}</h3>
                  <p className="text-xs text-[#71717A] mt-1">{plat.supportedMedia}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {plat.postTypes.map((t) => (
                      <span
                        key={t}
                        className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-[#F6F6F7] text-[#3F3F46]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 pt-3 border-t border-[#F3F1EE] flex items-center justify-between text-xs font-bold text-[#F98748]">
                  <span>Configure channel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0284C7]">
            Platform Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] mt-2 tracking-tight">
            Designed for high-velocity social teams
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] mt-2.5">
            Inspired by Buffer’s publishing clarity and elevated with tactile, luminous SaaS craft for Ankle Gaming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="sociafy-card sociafy-card-hover p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${f.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-[#8E8E98] uppercase tracking-wider">
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#18181B]">{f.title}</h3>
                <p className="text-sm text-[#52525B] mt-2 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-white/80 border-t border-[#EFECE9] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F98748]">
                How It Works
              </span>
              <h2 className="text-3xl font-extrabold text-[#18181B] mt-2 tracking-tight">
                From idea to scheduled campaign in 3 steps
              </h2>
            </div>
            <Link
              to="/register"
              className="btn-coral px-5 py-2.5 text-xs font-bold self-start md:self-auto inline-flex items-center gap-1.5"
            >
              Create Workspace <Zap className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_STEPS.map((s) => (
              <div key={s.step} className="promo-aurora-card rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-white border border-[#ECE8E4] text-sm font-extrabold text-[#F98748] shadow-2xs">
                    {s.step}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#18181B] mt-4">{s.title}</h3>
                  <p className="text-sm text-[#52525B] mt-2 leading-relaxed">{s.desc}</p>
                </div>
                <Link
                  to={s.link}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#18181B] hover:text-[#F98748] transition-colors"
                >
                  {s.cta} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Contrast Brand Footer showcasing Official White AnkleGaming Logo */}
      <footer className="bg-[#121318] text-white pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-2 space-y-4">
              <BrandLogo to="/" theme="dark" size="lg" showProductTag />
              <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                Ankle Social Hub is Ankle Gaming’s unified social publishing, calendar, and analytics command center for modern studios, creators, and brand pods.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#38B6FF]" />
                Frontend UI Phase · Ready for REST/OAuth2 Integration
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3.5">
                Workspace Pages
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                <li><Link to="/dashboard" className="hover:text-[#F98748]">Dashboard</Link></li>
                <li><Link to="/create-post" className="hover:text-[#F98748]">Create Post</Link></li>
                <li><Link to="/calendar" className="hover:text-[#F98748]">Content Calendar</Link></li>
                <li><Link to="/queue" className="hover:text-[#F98748]">Publishing Queue</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3.5">
                Insights &amp; Channels
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                <li><Link to="/channels" className="hover:text-[#38B6FF]">Social Channels</Link></li>
                <li><Link to="/analytics" className="hover:text-[#38B6FF]">Analytics &amp; Heatmap</Link></li>
                <li><Link to="/settings" className="hover:text-[#38B6FF]">Workspace Settings</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3.5">
                Account Access
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                <li><Link to="/login" className="hover:text-white">Sign In</Link></li>
                <li><Link to="/register" className="hover:text-white">Create Account</Link></li>
                <li><Link to="/forgot-password" className="hover:text-white">Reset Password</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} Ankle Gaming · Ankle Social Hub. All rights reserved.</p>
            <p>Design Your Future With Us · Frontend Demo Build</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
