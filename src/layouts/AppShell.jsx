import React, { useState } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  PenSquare,
  Layers,
  CalendarDays,
  Radio,
  BarChart3,
  Settings,
  Globe,
  Search,
  Bell,
  Mail,
  ChevronDown,
  Trophy,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  Plus,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import DemoModeBadge from '../components/common/DemoModeBadge';
import CommandSearchModal from '../components/common/CommandSearchModal';
import UpgradeModal from '../components/common/UpgradeModal';
import { useHub } from '../context/HubContext';

const MAIN_NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/create-post', label: 'Create Post', icon: PenSquare },
  { to: '/queue', label: 'Publishing Queue', icon: Layers, badgeKey: 'queue' },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/channels', label: 'Social Channels', icon: Radio },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
];

const GENERAL_NAV = [
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/', label: 'Product Site', icon: Globe },
];

const LOCALES = [
  { code: 'EN', label: 'English (UTC)', badge: 'US' },
  { code: 'IN', label: 'English (IST)', badge: 'IN' },
  { code: 'UK', label: 'English (GMT)', badge: 'GB' },
];

export default function AppShell({ children }) {
  const {
    user,
    updateUser,
    posts,
    activities,
    setIsSearchOpen,
    setIsUpgradeOpen,
    addToast,
  } = useHub();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadCleared, setUnreadCleared] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const scheduledCount = posts.filter((p) => p.status === 'scheduled').length;
  const failedCount = posts.filter((p) => p.status === 'failed').length;

  const renderNavItem = (item, isMobile = false) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.to;

    return (
      <NavLink
        key={item.to}
        to={item.to}
        onClick={() => isMobile && setMobileOpen(false)}
        className="relative flex items-center group"
      >
        <span
          className={`absolute -left-3 w-[3.5px] rounded-r-full bg-gradient-to-b from-[#FA9258] to-[#EE6B28] transition-all duration-200 ${
            isActive ? 'h-6 opacity-100' : 'h-0 opacity-0'
          }`}
        />
        <div
          className={`w-full flex items-center ${
            collapsed && !isMobile ? 'justify-center px-2 py-2.5' : 'justify-between px-3 py-2.5'
          } rounded-xl transition-all duration-200 ${
            isActive
              ? 'nav-pill-active text-[#18181B] font-bold'
              : 'text-[#52525B] hover:text-[#18181B] hover:bg-white/70 font-medium'
          }`}
          title={collapsed && !isMobile ? item.label : undefined}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#F98748] text-white shadow-xs'
                  : 'text-[#71717A] group-hover:text-[#18181B]'
              }`}
            >
              <Icon className="w-[17px] h-[17px]" />
            </span>
            {(!collapsed || isMobile) && (
              <span className="text-[13.5px] truncate">{item.label}</span>
            )}
          </div>

          {(!collapsed || isMobile) && item.badgeKey === 'queue' && (
            <div className="flex items-center gap-1">
              {failedCount > 0 && (
                <span
                  className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-100 text-rose-700"
                  title={`${failedCount} failed posts`}
                >
                  {failedCount}!
                </span>
              )}
              <span className="px-2 py-0.5 text-[10.5px] font-bold rounded-full bg-[#F2F1EF] text-[#52525B]">
                {scheduledCount}
              </span>
            </div>
          )}
        </div>
      </NavLink>
    );
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full justify-between px-3 py-5 select-none">
      <div className="space-y-6">
        <div
          className={`flex items-center ${
            collapsed && !isMobile ? 'justify-center' : 'justify-between px-1.5'
          }`}
        >
          <BrandLogo
            to="/dashboard"
            collapsed={collapsed && !isMobile}
            showProductTag={true}
            size="md"
          />
          {!isMobile && (
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              className={`w-7 h-7 rounded-lg text-[#8E8E98] hover:text-[#18181B] hover:bg-white flex items-center justify-center transition-colors ${
                collapsed ? 'hidden' : ''
              }`}
              title="Collapse sidebar"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="w-8 h-8 rounded-full bg-white border border-[#ECE9E5] flex items-center justify-center text-[#52525B]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {collapsed && !isMobile && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="w-8 h-8 rounded-lg bg-white border border-[#ECE9E5] text-[#52525B] hover:text-[#18181B] flex items-center justify-center"
              title="Expand sidebar"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="space-y-1">
          {(!collapsed || isMobile) && (
            <p className="px-2.5 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#9CA3AF]">
              Main Menu
            </p>
          )}
          <div className="space-y-1">{MAIN_NAV.map((item) => renderNavItem(item, isMobile))}</div>
        </div>

        <div className="space-y-1">
          {(!collapsed || isMobile) && (
            <p className="px-2.5 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#9CA3AF]">
              General
            </p>
          )}
          <div className="space-y-1">{GENERAL_NAV.map((item) => renderNavItem(item, isMobile))}</div>
        </div>
      </div>

      {(!collapsed || isMobile) ? (
        <div className="mt-6 promo-aurora-card rounded-2xl p-4 text-center relative overflow-hidden">
          <div className="mx-auto mb-2.5 w-11 h-11 rounded-full bg-gradient-to-br from-[#FB7185] to-[#F98748] p-0.5 shadow-md">
            <div className="w-full h-full rounded-full border border-white/60 flex items-center justify-center text-white">
              <Trophy className="w-5 h-5" />
            </div>
          </div>
          <h4 className="text-[13.5px] font-extrabold text-[#18181B]">Get Studio Pro!</h4>
          <p className="text-[11px] text-[#71717A] mt-1 leading-relaxed">
            Unlock multi-pod approvals &amp; automated optimal queue slots.
          </p>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setIsUpgradeOpen(true);
            }}
            className="mt-3.5 w-full btn-coral py-2 px-3 text-xs font-bold"
          >
            Upgrade plan
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsUpgradeOpen(true)}
          className="mx-auto w-10 h-10 rounded-xl bg-gradient-to-br from-[#FB7185] to-[#F98748] text-white flex items-center justify-center shadow-coralGlow"
          title="Upgrade Studio Plan"
        >
          <Trophy className="w-4 h-4" />
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen sociafy-ambient-bg lg:p-3 xl:p-4">
      <div className="max-w-[1600px] mx-auto min-h-[calc(100vh-2rem)] bg-[#FDFCFB] lg:rounded-[28px] lg:border lg:border-white/90 lg:shadow-shell flex overflow-hidden">
        <aside
          className={`hidden lg:block shrink-0 bg-[#F9F8F6] border-r border-[#EFECE9] transition-all duration-300 ${
            collapsed ? 'w-[82px]' : 'w-[248px]'
          }`}
        >
          {renderSidebarContent(false)}
        </aside>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-zinc-900/35 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="relative z-10 w-[272px] max-w-[85vw] bg-[#F9F8F6] h-full shadow-2xl overflow-y-auto">
              {renderSidebarContent(true)}
            </aside>
          </div>
        )}

        <div className="flex-1 min-w-0 flex flex-col bg-[#FEFDFA]">
          <header className="sticky top-0 z-20 bg-[#FEFDFA]/90 backdrop-blur-md border-b border-[#F2EFEA] px-4 sm:px-6 lg:px-8 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  className="lg:hidden w-10 h-10 rounded-full bg-[#F6F6F7] border border-[#ECEAE8] flex items-center justify-center text-[#27272A]"
                  aria-label="Open navigation menu"
                >
                  <Menu className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  className="flex-1 flex items-center justify-between gap-2 px-4 py-2.5 rounded-full bg-[#F6F6F7] hover:bg-[#EFEFF1] border border-[#ECEAE8] text-left transition-colors group"
                >
                  <span className="flex items-center gap-2.5 text-[13px] text-[#8E8E98] group-hover:text-[#52525B] truncate">
                    <Search className="w-4 h-4 text-[#52525B] shrink-0" />
                    <span className="truncate">Search posts, channels, hashtags...</span>
                  </span>
                  <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[11px] font-semibold text-[#52525B] bg-white rounded-full border border-[#E5E3E0] shadow-2xs shrink-0">
                    ⌘ F
                  </kbd>
                </button>
              </div>

              <div className="flex items-center gap-2 sm:gap-2.5">
                <DemoModeBadge />

                <Link
                  to="/create-post"
                  className="hidden md:inline-flex lg:hidden btn-coral px-3.5 py-2 text-xs font-bold items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Post
                </Link>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setInboxOpen((v) => !v);
                      setNotifOpen(false);
                      setLocaleOpen(false);
                      setProfileOpen(false);
                    }}
                    className="w-10 h-10 rounded-full bg-[#F6F6F7] hover:bg-[#ECECEE] border border-[#ECEAE8] flex items-center justify-center text-[#27272A] transition-colors"
                    aria-label="Team activity inbox"
                  >
                    <Mail className="w-[17px] h-[17px]" />
                  </button>

                  {inboxOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setInboxOpen(false)} />
                      <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-[#ECE8E4] shadow-floatTip p-4 z-40 animate-fadeUp">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-xs font-bold text-[#18181B]">Team Approval Notes</h4>
                          <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-[#EAF7FF] text-[#0369A1]">
                            2 Demo Threads
                          </span>
                        </div>
                        <div className="space-y-2.5">
                          <div className="p-2.5 rounded-xl bg-[#FAF9F7] border border-[#EFECE9]">
                            <p className="text-xs font-semibold text-[#18181B]">Maya Nair · Art Pod</p>
                            <p className="text-[11.5px] text-[#52525B] mt-0.5">
                              &ldquo;Uploaded the updated 120 FPS dev log card to Drafts!&rdquo;
                            </p>
                          </div>
                          <div className="p-2.5 rounded-xl bg-[#FAF9F7] border border-[#EFECE9]">
                            <p className="text-xs font-semibold text-[#18181B]">Arjun Mehta · Community</p>
                            <p className="text-[11.5px] text-[#52525B] mt-0.5">
                              &ldquo;Can we schedule the Delhi Studio RSVP reminder for Saturday 3 PM?&rdquo;
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setInboxOpen(false);
                            navigate('/queue');
                          }}
                          className="mt-3 w-full btn-soft py-2 text-xs font-semibold"
                        >
                          Review Drafts in Queue
                        </button>
                      </div>
                    </>
                  )}
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setNotifOpen((v) => !v);
                      setInboxOpen(false);
                      setLocaleOpen(false);
                      setProfileOpen(false);
                    }}
                    className="relative w-10 h-10 rounded-full bg-[#F6F6F7] hover:bg-[#ECECEE] border border-[#ECEAE8] flex items-center justify-center text-[#27272A] transition-colors"
                    aria-label="Notifications"
                  >
                    <Bell className="w-[17px] h-[17px]" />
                    {!unreadCleared && (
                      <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#F98748] ring-2 ring-white" />
                    )}
                  </button>

                  {notifOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
                      <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-[#ECE8E4] shadow-floatTip p-4 z-40 animate-fadeUp">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-xs font-bold text-[#18181B]">Workspace Alerts</h4>
                          <button
                            type="button"
                            onClick={() => {
                              setUnreadCleared(true);
                              addToast('Notifications Marked Read', 'All workspace alerts cleared.');
                            }}
                            className="text-[11px] font-semibold text-[#F98748] hover:underline"
                          >
                            Mark all read
                          </button>
                        </div>
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {activities.slice(0, 4).map((act) => (
                            <div
                              key={act.id}
                              className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FAF9F7] border border-[#EFECE9]"
                            >
                              {act.type === 'failed' ? (
                                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                              ) : (
                                <CheckCircle2 className="w-4 h-4 text-[#22A958] shrink-0 mt-0.5" />
                              )}
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[#18181B] leading-snug">{act.title}</p>
                                <p className="text-[11px] text-[#71717A] mt-0.5">{act.detail}</p>
                                <span className="text-[10px] text-[#9CA3AF]">{act.time}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="relative hidden sm:block">
                  <button
                    type="button"
                    onClick={() => {
                      setLocaleOpen((v) => !v);
                      setNotifOpen(false);
                      setInboxOpen(false);
                      setProfileOpen(false);
                    }}
                    className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-[#F6F6F7] hover:bg-[#ECECEE] border border-[#ECEAE8] text-xs font-bold text-[#27272A] transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#38B6FF] to-[#F98748] text-white text-[10px] font-extrabold flex items-center justify-center">
                      {user.language || 'EN'}
                    </span>
                    <span>{user.language || 'EN'}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#71717A]" />
                  </button>

                  {localeOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setLocaleOpen(false)} />
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl border border-[#ECE8E4] shadow-floatTip p-1.5 z-40 animate-fadeUp">
                        {LOCALES.map((loc) => (
                          <button
                            key={loc.code}
                            type="button"
                            onClick={() => {
                              updateUser({ language: loc.code });
                              setLocaleOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                              user.language === loc.code
                                ? 'bg-[#FFF3EB] text-[#C2410C]'
                                : 'text-[#3F3F46] hover:bg-[#FAF9F7]'
                            }`}
                          >
                            <span>{loc.label}</span>
                            <span className="text-[10px] font-bold text-[#8E8E98]">{loc.badge}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="relative pl-1">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen((v) => !v);
                      setNotifOpen(false);
                      setInboxOpen(false);
                      setLocaleOpen(false);
                    }}
                    className="flex items-center gap-2.5 p-1 pr-2 rounded-full hover:bg-[#F6F6F7] transition-colors text-left"
                  >
                    <img
                      src={user.avatar || '/demo-media/avatar-lead.svg'}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#E5E2DC]"
                    />
                    <div className="hidden xl:block leading-tight">
                      <p className="text-[13px] font-bold text-[#18181B]">{user.name}</p>
                      <p className="text-[11px] text-[#71717A]">{user.role}</p>
                    </div>
                  </button>

                  {profileOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setProfileOpen(false)} />
                      <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl border border-[#ECE8E4] shadow-floatTip p-2 z-40 animate-fadeUp">
                        <div className="px-3 py-2 border-b border-[#F2EFEA] mb-1">
                          <p className="text-xs font-bold text-[#18181B]">{user.name}</p>
                          <p className="text-[11px] text-[#71717A] truncate">{user.email}</p>
                          <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF2EA] text-[#EA6A24]">
                            {user.plan}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setProfileOpen(false);
                            navigate('/settings');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#3F3F46] hover:bg-[#FAF9F7]"
                        >
                          <Settings className="w-3.5 h-3.5" />
                          Profile &amp; Workspace Settings
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setProfileOpen(false);
                            navigate('/');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#3F3F46] hover:bg-[#FAF9F7]"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          View Landing Page
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setProfileOpen(false);
                            navigate('/login');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 mt-0.5"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          Switch / Sign Out (Demo)
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">{children}</main>
        </div>
      </div>

      <CommandSearchModal />
      <UpgradeModal />
    </div>
  );
}
