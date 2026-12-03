import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Upload,
  Hash,
  Calendar as CalendarIcon,
  Send,
  Save,
  X,
  Plus,
  Film,
  Image as ImageIcon,
  Sliders,
  Eye,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  MapPin,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import { useHub } from '../context/HubContext';
import { PLATFORM_META, DEMO_MEDIA_LIBRARY } from '../data/mockData';
import { PlatformCircleIcon, PlatformGlyph } from '../components/common/PlatformIcon';

const HASHTAG_BUNDLES = [
  { label: 'Gaming Launch', tags: ['#AnkleGaming', '#NeonRift', '#Esports', '#Multiplayer'] },
  { label: 'Studio & Tech', tags: ['#GameDev', '#UIUX', '#IndieStudio', '#DesignYourFuture'] },
  { label: 'Local HQ', tags: ['#AnkleGamingHQ', '#Playtest', '#StudioTour'] },
];

const CAPTION_TEMPLATES = [
  {
    label: 'Launch Hype',
    text: 'Season 04: NEON RIFT goes live this Friday! Gather your squad for ranked qualifiers, live creator drops, and custom arena rewards.',
  },
  {
    label: 'Engineering Log',
    text: 'Engineering deep dive: How our multiplayer pod reduced frame pacing jitter by 38% and rolled out 128 Hz competitive servers.',
  },
  {
    label: 'Community Question',
    text: 'Quick community check-in: Which Neon Rift map lighting variant are you voting into the competitive pool next week?',
  },
];

const SMART_SLOTS = [
  { label: 'Today · 6:00 PM', value: '2026-12-03T18:00' },
  { label: 'Tomorrow · 12:00 PM', value: '2026-12-04T12:00' },
  { label: 'Sat · 3:00 PM Peak', value: '2026-12-05T15:00' },
];

const DEFAULT_CUSTOMIZATIONS = {
  instagram: { postType: 'Reel', firstComment: 'Drop your squad tag below! 🔥', location: 'Ankle Gaming Global' },
  facebook: { postType: 'Page Post', ctaLabel: 'Learn More', ctaUrl: 'https://anklegaming.example/hub' },
  linkedin: { postType: 'Company Update', visibility: 'Public' },
  x: { customText: '', threadMode: false, replyScope: 'Everyone' },
  gbp: { postType: "What's New", ctaType: 'Learn More', ctaUrl: 'https://anklegaming.example/studio' },
};

export default function CreatePostPage() {
  const { channels, savePost, composerSeed, setComposerSeed, addToast } = useHub();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('Season 04 Creator Co-Stream Announcement');
  const [campaign, setCampaign] = useState('Season 04 Launch');
  const [selectedPlatforms, setSelectedPlatforms] = useState(['instagram', 'linkedin', 'x']);
  const [caption, setCaption] = useState(
    'Calling all creators & competitive squads! Co-stream kits, custom overlays, and early server access for Neon Rift Season 04 are officially ready.'
  );
  const [hashtags, setHashtags] = useState(['#AnkleGaming', '#NeonRift', '#CreatorSpotlight']);
  const [tagInput, setTagInput] = useState('');
  const [media, setMedia] = useState(DEMO_MEDIA_LIBRARY[0]);
  const [scheduledAt, setScheduledAt] = useState('2026-12-04T18:00');
  const [customizations, setCustomizations] = useState(DEFAULT_CUSTOMIZATIONS);

  const [activeCustomTab, setActiveCustomTab] = useState('instagram');
  const [previewPlatform, setPreviewPlatform] = useState('instagram');
  const [isDragging, setIsDragging] = useState(false);

  // Hydrate if user clicked Edit from Queue or Schedule Slot from Calendar
  useEffect(() => {
    if (!composerSeed) return;
    setEditingId(composerSeed.id || null);
    if (composerSeed.title !== undefined) setTitle(composerSeed.title);
    if (composerSeed.caption !== undefined) setCaption(composerSeed.caption);
    if (composerSeed.hashtags) setHashtags(composerSeed.hashtags);
    if (composerSeed.platforms?.length) {
      setSelectedPlatforms(composerSeed.platforms);
      setActiveCustomTab(composerSeed.platforms[0]);
      setPreviewPlatform(composerSeed.platforms[0]);
    }
    if (composerSeed.media !== undefined) setMedia(composerSeed.media);
    if (composerSeed.scheduledAt) {
      setScheduledAt(composerSeed.scheduledAt.slice(0, 16));
    }
    if (composerSeed.customizations) {
      setCustomizations((prev) => ({ ...prev, ...composerSeed.customizations }));
    }
  }, [composerSeed]);

  // Keep preview & custom tabs synced with selected platforms
  useEffect(() => {
    if (selectedPlatforms.length > 0 && !selectedPlatforms.includes(previewPlatform)) {
      setPreviewPlatform(selectedPlatforms[0]);
    }
    if (selectedPlatforms.length > 0 && !selectedPlatforms.includes(activeCustomTab)) {
      setActiveCustomTab(selectedPlatforms[0]);
    }
  }, [selectedPlatforms, previewPlatform, activeCustomTab]);

  const togglePlatform = (pid) => {
    setSelectedPlatforms((prev) => {
      if (prev.includes(pid)) {
        if (prev.length === 1) {
          addToast('Keep at least 1 channel', 'A post needs at least one target platform.', 'info');
          return prev;
        }
        return prev.filter((p) => p !== pid);
      }
      return [...prev, pid];
    });
  };

  const fullCaptionWithTags = useMemo(() => {
    const tagStr = hashtags.join(' ');
    return tagStr ? `${caption.trim()}\n\n${tagStr}` : caption.trim();
  }, [caption, hashtags]);

  const strictestLimit = useMemo(() => {
    if (!selectedPlatforms.length) return 2200;
    return Math.min(...selectedPlatforms.map((p) => PLATFORM_META[p]?.charLimit || 2200));
  }, [selectedPlatforms]);

  const effectiveXLength = useMemo(() => {
    const xOverride = customizations.x?.customText?.trim();
    return xOverride ? xOverride.length : fullCaptionWithTags.length;
  }, [customizations.x, fullCaptionWithTags]);

  const handleFileUpload = (file) => {
    if (!file) return;
    const isVideo = file.type.startsWith('video/');
    const objectUrl = URL.createObjectURL(file);
    setMedia({
      id: `local-${Date.now()}`,
      title: file.name,
      type: isVideo ? 'video' : 'image',
      isUploadedBlob: true,
      url: objectUrl,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
    });
    addToast('Media Attached', `Loaded ${file.name} for live multi-channel preview.`);
  };

  const addHashtag = (e) => {
    e?.preventDefault();
    const cleaned = tagInput.trim().replace(/^#+/, '');
    if (!cleaned) return;
    const formatted = `#${cleaned.replace(/\s+/g, '')}`;
    if (!hashtags.includes(formatted)) {
      setHashtags((prev) => [...prev, formatted]);
    }
    setTagInput('');
  };

  const updateCustomization = (plat, key, val) => {
    setCustomizations((prev) => ({
      ...prev,
      [plat]: {
        ...prev[plat],
        [key]: val,
      },
    }));
  };

  const resetComposer = () => {
    setComposerSeed(null);
    setEditingId(null);
    setTitle('');
    setCaption('');
    setHashtags(['#AnkleGaming']);
    setMedia(null);
    addToast('Composer Cleared', 'Ready for a fresh multi-platform post.', 'info');
  };

  const submitPost = (status) => {
    if (!caption.trim()) {
      addToast('Caption Required', 'Write a post caption before saving or scheduling.', 'error');
      return;
    }
    if (selectedPlatforms.includes('x') && effectiveXLength > 280 && !customizations.x?.threadMode && status !== 'draft') {
      addToast(
        'X Character Limit (280)',
        'Shorten copy, enable X Thread Mode, or enter a custom X override below.',
        'error'
      );
      setActiveCustomTab('x');
      return;
    }

    savePost({
      id: editingId || undefined,
      title: title.trim() || caption.trim().slice(0, 44),
      campaign,
      caption: caption.trim(),
      hashtags,
      platforms: selectedPlatforms,
      status,
      scheduledAt: scheduledAt.length === 16 ? `${scheduledAt}:00` : scheduledAt,
      media,
      customizations,
    });

    setComposerSeed(null);
    navigate(`/queue?tab=${status === 'draft' ? 'draft' : status === 'published' ? 'published' : 'scheduled'}`);
  };

  const activePreviewText =
    previewPlatform === 'x' && customizations.x?.customText?.trim()
      ? customizations.x.customText.trim()
      : caption;

  return (
    <div className="space-y-6 animate-fadeUp">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight">
              {editingId ? 'Edit Post in Composer' : 'Create Multi-Platform Post'}
            </h1>
            {editingId && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF2EA] text-[#EA6A24]">
                Editing Existing Item
              </span>
            )}
          </div>
          <p className="text-sm text-[#71717A] mt-0.5">
            Compose once, customize per network, preview natively, and queue at peak community hours.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={resetComposer}
            className="btn-soft px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear Composer
          </button>
        </div>
      </div>

      {/* Main 12-Col Layout: Left Composer (7 cols), Right Sticky Live Preview & Schedule (5 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN */}
        <div className="xl:col-span-7 space-y-5">
          {/* 1. Platform Selection */}
          <div className="sociafy-card p-5">
            <div className="flex items-center justify-between mb-3.5">
              <div>
                <h2 className="text-sm font-bold text-[#18181B]">1. Select Target Platforms</h2>
                <p className="text-xs text-[#71717A]">
                  Choose one or more Ankle Gaming channels ({selectedPlatforms.length} selected)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlatforms(Object.keys(PLATFORM_META))}
                className="text-xs font-bold text-[#F98748] hover:underline"
              >
                Select all 5
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {Object.values(PLATFORM_META).map((plat) => {
                const isSelected = selectedPlatforms.includes(plat.id);
                const channelState = channels.find((c) => c.platform === plat.id)?.status || 'connected';

                return (
                  <button
                    key={plat.id}
                    type="button"
                    onClick={() => togglePlatform(plat.id)}
                    className={`relative p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-[#FFF7F2] border-[#F98748] shadow-xs'
                        : 'bg-[#FAF9F7] border-[#ECE9E5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <PlatformCircleIcon platform={plat.id} size="sm" />
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#F98748] border-[#F98748] text-white'
                            : 'border-[#D4D0CA] bg-white'
                        }`}
                      >
                        {isSelected && <CheckCircle2 className="w-3 h-3" />}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#18181B] truncate">
                      {plat.id === 'gbp' ? 'Google Biz' : plat.name}
                    </p>
                    <p className="text-[10.5px] text-[#71717A] mt-0.5">
                      {channelState === 'reauth' ? 'Reauth warning' : `${plat.charLimit} max`}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Master Caption & Templates */}
          <div className="sociafy-card p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                  Internal Post Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Season 04 Trailer Drop"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold text-[#18181B] focus:outline-none focus:bg-white focus:border-[#F98748]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3F3F46] mb-1">Campaign Tag</label>
                <input
                  type="text"
                  value={campaign}
                  onChange={(e) => setCampaign(e.target.value)}
                  placeholder="Season 04"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold text-[#18181B] focus:outline-none focus:bg-white focus:border-[#F98748]"
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label className="text-sm font-bold text-[#18181B]">2. Post Caption</label>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {CAPTION_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.label}
                      type="button"
                      onClick={() => setCaption(tpl.text)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FFF2EA] text-[#EA6A24] hover:bg-[#FFE6D6]"
                    >
                      <Sparkles className="w-3 h-3" />
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={5}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Share your update, dev log, event invite, or product drop..."
                className="w-full p-4 rounded-2xl bg-[#FAF9F7] border border-[#E7E4E0] text-sm text-[#18181B] leading-relaxed focus:outline-none focus:bg-white focus:border-[#F98748] resize-y"
              />

              {/* Emoji Bar & Character Counter */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-semibold text-[#8E8E98] mr-1">Insert:</span>
                  {['🚀', '🔥', '🎮', '✨', '🏆', '👇'].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setCaption((c) => `${c} ${emoji}`)}
                      className="w-7 h-7 rounded-lg bg-[#F6F6F7] hover:bg-[#ECECEE] text-sm flex items-center justify-center"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs font-semibold">
                  {selectedPlatforms.includes('x') && (
                    <span
                      className={
                        effectiveXLength > 280 && !customizations.x?.threadMode
                          ? 'text-rose-600 font-bold'
                          : 'text-[#52525B]'
                      }
                    >
                      X: {effectiveXLength}/280{' '}
                      {customizations.x?.threadMode ? '(Thread On)' : ''}
                    </span>
                  )}
                  <span
                    className={
                      fullCaptionWithTags.length > strictestLimit
                        ? 'text-[#EA6A24]'
                        : 'text-[#71717A]'
                    }
                  >
                    Total: {fullCaptionWithTags.length} chars
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Hashtags Manager */}
          <div className="sociafy-card p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-[#F98748]" />
                <h2 className="text-sm font-bold text-[#18181B]">3. Hashtags</h2>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {HASHTAG_BUNDLES.map((b) => (
                  <button
                    key={b.label}
                    type="button"
                    onClick={() =>
                      setHashtags((prev) => Array.from(new Set([...prev, ...b.tags])))
                    }
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F6F6F7] hover:bg-[#ECECEE] text-[#3F3F46]"
                  >
                    + {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {hashtags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#EAF7FF] text-[#0369A1] border border-[#C6E8FF]"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => setHashtags((prev) => prev.filter((t) => t !== tag))}
                    className="hover:text-rose-600"
                    aria-label={`Remove ${tag}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            <form onSubmit={addHashtag} className="flex items-center gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Add custom hashtag (e.g. EsportsFinals)"
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs text-[#18181B] focus:outline-none focus:bg-white focus:border-[#F98748]"
              />
              <button
                type="submit"
                className="btn-soft px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Tag
              </button>
            </form>
          </div>

          {/* 4. Image / Video Upload & Demo Asset Library */}
          <div className="sociafy-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#18181B]">
                  4. Image &amp; Video Media Preview
                </h2>
                <p className="text-xs text-[#71717A]">
                  Upload from your device or pick an Ankle Gaming campaign visual below
                </p>
              </div>
              {media && (
                <button
                  type="button"
                  onClick={() => setMedia(null)}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Remove media
                </button>
              )}
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFileUpload(e.dataTransfer.files?.[0]);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`cursor-pointer rounded-2xl border-2 border-dashed p-5 text-center transition-all ${
                isDragging
                  ? 'border-[#F98748] bg-[#FFF4EC]'
                  : 'border-[#E2DFDA] bg-[#FAF9F7] hover:border-[#F98748]/60'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files?.[0])}
              />
              <div className="mx-auto w-10 h-10 rounded-xl bg-white border border-[#ECE8E3] flex items-center justify-center text-[#F98748] mb-2">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-[#18181B]">
                Drop an image or MP4 video here, or <span className="text-[#F98748]">browse files</span>
              </p>
              <p className="text-[11px] text-[#8E8E98] mt-0.5">
                Supports PNG, JPG, WEBP, GIF &amp; MP4 · Instant local browser preview
              </p>
            </div>

            {media && (
              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF9F7] border border-[#EFECE9]">
                <div className="flex items-center gap-3 min-w-0">
                  {media.type === 'video' && media.isUploadedBlob ? (
                    <video
                      src={media.url}
                      className="w-20 h-14 rounded-xl object-cover bg-black shrink-0"
                    />
                  ) : (
                    <img
                      src={media.url}
                      alt={media.title}
                      className="w-20 h-14 rounded-xl object-cover shrink-0 border border-[#E7E4E0]"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      {media.type === 'video' ? (
                        <Film className="w-3.5 h-3.5 text-[#E860F0]" />
                      ) : (
                        <ImageIcon className="w-3.5 h-3.5 text-[#38B6FF]" />
                      )}
                      <p className="text-xs font-bold text-[#18181B] truncate">{media.title}</p>
                    </div>
                    <p className="text-[11px] text-[#71717A] mt-0.5">
                      {media.type.toUpperCase()} · {media.size}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-[#EAFBF0] text-[#1E9E52] shrink-0">
                  Attached
                </span>
              </div>
            )}

            {/* Quick Demo Asset Picker */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E98] mb-2">
                Quick-Attach Ankle Gaming Demo Media
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {DEMO_MEDIA_LIBRARY.map((asset) => {
                  const selected = media?.id === asset.id;
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => setMedia(asset)}
                      className={`group rounded-xl overflow-hidden border text-left transition-all ${
                        selected
                          ? 'border-[#F98748] ring-2 ring-[#F98748]/25'
                          : 'border-[#ECE9E5] hover:border-[#D4D0CA]'
                      }`}
                    >
                      <div className="relative">
                        <img
                          src={asset.url}
                          alt={asset.title}
                          className="w-full h-16 object-cover"
                        />
                        {asset.type === 'video' && (
                          <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/75 text-white text-[9px] font-bold">
                            VIDEO {asset.duration}
                          </span>
                        )}
                      </div>
                      <p className="p-1.5 text-[10.5px] font-semibold text-[#27272A] truncate bg-white">
                        {asset.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5. Platform-Specific Customization */}
          <div className="sociafy-card p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#F98748]" />
              <div>
                <h2 className="text-sm font-bold text-[#18181B]">
                  5. Platform-Specific Customization
                </h2>
                <p className="text-xs text-[#71717A]">
                  Tailor formats, CTAs, threads, and first comments per selected platform
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-[#F2EFEA] pb-3">
              {selectedPlatforms.map((pid) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => {
                    setActiveCustomTab(pid);
                    setPreviewPlatform(pid);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    activeCustomTab === pid
                      ? 'bg-[#18181B] text-white'
                      : 'bg-[#F6F6F7] text-[#52525B] hover:bg-[#ECECEE]'
                  }`}
                >
                  <PlatformGlyph platform={pid} className="w-3.5 h-3.5" />
                  <span>{PLATFORM_META[pid]?.name}</span>
                </button>
              ))}
            </div>

            {activeCustomTab === 'instagram' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 animate-fadeUp">
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    Instagram Format
                  </label>
                  <select
                    value={customizations.instagram?.postType || 'Reel'}
                    onChange={(e) => updateCustomization('instagram', 'postType', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold"
                  >
                    {PLATFORM_META.instagram.postTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">Location Tag</label>
                  <input
                    type="text"
                    value={customizations.instagram?.location || ''}
                    onChange={(e) => updateCustomization('instagram', 'location', e.target.value)}
                    placeholder="e.g., Global Arena / Delhi HQ"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    Auto First Comment (keeps main caption clean)
                  </label>
                  <input
                    type="text"
                    value={customizations.instagram?.firstComment || ''}
                    onChange={(e) =>
                      updateCustomization('instagram', 'firstComment', e.target.value)
                    }
                    placeholder="Add hashtags or CTA question in first comment..."
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs"
                  />
                </div>
              </div>
            )}

            {activeCustomTab === 'facebook' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 animate-fadeUp">
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    Facebook Post Type
                  </label>
                  <select
                    value={customizations.facebook?.postType || 'Page Post'}
                    onChange={(e) => updateCustomization('facebook', 'postType', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold"
                  >
                    {PLATFORM_META.facebook.postTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    Link Card Button Label
                  </label>
                  <input
                    type="text"
                    value={customizations.facebook?.ctaLabel || ''}
                    onChange={(e) => updateCustomization('facebook', 'ctaLabel', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    Link Preview URL
                  </label>
                  <input
                    type="url"
                    value={customizations.facebook?.ctaUrl || ''}
                    onChange={(e) => updateCustomization('facebook', 'ctaUrl', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs"
                  />
                </div>
              </div>
            )}

            {activeCustomTab === 'linkedin' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 animate-fadeUp">
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    LinkedIn Format
                  </label>
                  <select
                    value={customizations.linkedin?.postType || 'Company Update'}
                    onChange={(e) => updateCustomization('linkedin', 'postType', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold"
                  >
                    {PLATFORM_META.linkedin.postTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    Audience Visibility
                  </label>
                  <select
                    value={customizations.linkedin?.visibility || 'Public'}
                    onChange={(e) => updateCustomization('linkedin', 'visibility', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold"
                  >
                    <option value="Public">Public (Anyone on LinkedIn)</option>
                    <option value="Followers Only">Company Followers Only</option>
                  </select>
                </div>
              </div>
            )}

            {activeCustomTab === 'x' && (
              <div className="space-y-3 animate-fadeUp">
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    Custom X Copy Override (optional — keeps X crisp under 280 chars)
                  </label>
                  <input
                    type="text"
                    maxLength={280}
                    value={customizations.x?.customText || ''}
                    onChange={(e) => updateCustomization('x', 'customText', e.target.value)}
                    placeholder="Leave blank to use master caption, or write a punchy 280-char X version..."
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#3F3F46] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(customizations.x?.threadMode)}
                      onChange={(e) => updateCustomization('x', 'threadMode', e.target.checked)}
                      className="rounded border-zinc-300 text-[#F98748] focus:ring-[#F98748]"
                    />
                    Auto-split long copy into numbered X Thread
                  </label>
                  <select
                    value={customizations.x?.replyScope || 'Everyone'}
                    onChange={(e) => updateCustomization('x', 'replyScope', e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold"
                  >
                    <option value="Everyone">Everyone can reply</option>
                    <option value="Followed accounts">Followed accounts only</option>
                  </select>
                </div>
              </div>
            )}

            {activeCustomTab === 'gbp' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fadeUp">
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">
                    GBP Update Type
                  </label>
                  <select
                    value={customizations.gbp?.postType || "What's New"}
                    onChange={(e) => updateCustomization('gbp', 'postType', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold"
                  >
                    {PLATFORM_META.gbp.postTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">CTA Button</label>
                  <select
                    value={customizations.gbp?.ctaType || 'Learn More'}
                    onChange={(e) => updateCustomization('gbp', 'ctaType', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs font-semibold"
                  >
                    <option value="Learn More">Learn More</option>
                    <option value="Sign Up">Sign Up</option>
                    <option value="Book">Book Visit</option>
                    <option value="Claim Offer">Claim Offer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3F3F46] mb-1">CTA Link</label>
                  <input
                    type="url"
                    value={customizations.gbp?.ctaUrl || ''}
                    onChange={(e) => updateCustomization('gbp', 'ctaUrl', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#E7E4E0] text-xs"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT STICKY COLUMN: Live Preview + Schedule & Publish Controls */}
        <div className="xl:col-span-5 space-y-5 xl:sticky xl:top-24">
          {/* Live Native Post Preview */}
          <div className="sociafy-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#38B6FF]" />
                <h2 className="text-sm font-bold text-[#18181B]">Live Platform Preview</h2>
              </div>
              <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#EAF7FF] text-[#0369A1]">
                Real-time Render
              </span>
            </div>

            {/* Platform Switcher Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-[#F6F6F7] p-1 rounded-2xl border border-[#ECEAE8]">
              {selectedPlatforms.map((pid) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => setPreviewPlatform(pid)}
                  className={`flex-1 min-w-[78px] inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl text-xs font-bold transition-all ${
                    previewPlatform === pid
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  <PlatformGlyph platform={pid} className="w-3.5 h-3.5" />
                  <span className="truncate">{PLATFORM_META[pid]?.shortName}</span>
                </button>
              ))}
            </div>

            {/* Simulated Native Social Card */}
            <div className="rounded-2xl border border-[#ECE8E3] bg-[#FAF9F7] p-4 space-y-3">
              {/* Author Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#18181B] flex items-center justify-center p-1.5">
                    <img
                      src="/brand/anklegaming-mark.png"
                      alt="Ankle Gaming"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#18181B]">
                      {PLATFORM_META[previewPlatform]?.handle || 'Ankle Gaming'}
                    </p>
                    <p className="text-[10.5px] text-[#71717A] flex items-center gap-1">
                      {previewPlatform === 'instagram' && customizations.instagram?.location ? (
                        <>
                          <MapPin className="w-3 h-3 text-[#F98748]" />
                          {customizations.instagram.location} · {customizations.instagram.postType}
                        </>
                      ) : previewPlatform === 'gbp' ? (
                        <>Google Search &amp; Maps · {customizations.gbp?.postType}</>
                      ) : previewPlatform === 'linkedin' ? (
                        <>12,900 followers · {customizations.linkedin?.visibility}</>
                      ) : (
                        <>Just now · {PLATFORM_META[previewPlatform]?.name}</>
                      )}
                    </p>
                  </div>
                </div>
                <PlatformCircleIcon platform={previewPlatform} size="sm" />
              </div>

              {/* Caption Body */}
              <div className="text-xs text-[#27272A] whitespace-pre-line leading-relaxed">
                {activePreviewText || 'Start typing your caption to preview how it renders...'}
                {hashtags.length > 0 && (
                  <p className="mt-2 font-semibold text-[#0284C7]">{hashtags.join(' ')}</p>
                )}
              </div>

              {/* Media Frame */}
              {media && (
                <div className="relative rounded-xl overflow-hidden border border-[#E5E2DD] bg-black/5">
                  {media.type === 'video' && media.isUploadedBlob ? (
                    <video src={media.url} controls className="w-full max-h-56 object-cover" />
                  ) : (
                    <img
                      src={media.url}
                      alt={media.title}
                      className="w-full max-h-56 object-cover"
                    />
                  )}
                  {media.type === 'video' && !media.isUploadedBlob && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/75 text-white text-[10px] font-bold">
                      ▶ Video Preview · {media.duration || '0:42'}
                    </span>
                  )}
                </div>
              )}

              {/* Platform-specific footer details */}
              {previewPlatform === 'instagram' && customizations.instagram?.firstComment && (
                <div className="p-2.5 rounded-xl bg-white border border-[#EFECE9] text-[11px] text-[#52525B]">
                  <strong className="text-[#18181B]">First comment:</strong>{' '}
                  {customizations.instagram.firstComment}
                </div>
              )}

              {(previewPlatform === 'gbp' || previewPlatform === 'facebook') && (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-[#EFECE9]">
                  <span className="text-[11px] font-semibold text-[#52525B] truncate">
                    {previewPlatform === 'gbp'
                      ? customizations.gbp?.ctaUrl
                      : customizations.facebook?.ctaUrl}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FFF2EA] text-[#EA6A24] text-[11px] font-bold inline-flex items-center gap-1 shrink-0">
                    {previewPlatform === 'gbp'
                      ? customizations.gbp?.ctaType
                      : customizations.facebook?.ctaLabel}
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              )}

              {/* Social Engagement Mock Row */}
              <div className="pt-2 border-t border-[#ECE9E5] flex items-center justify-between text-[#71717A]">
                <div className="flex items-center gap-4 text-xs">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5" /> Like
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" /> Reply
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </span>
                </div>
                <Bookmark className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Schedule & Publishing Controls Card */}
          <div className="promo-aurora-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-[#F98748]" />
                <h3 className="text-sm font-extrabold text-[#18181B]">
                  Schedule &amp; Publishing Controls
                </h3>
              </div>
              <span className="text-[10.5px] font-bold text-[#71717A]">Demo Queue</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3F3F46] mb-1.5">
                Scheduled Date &amp; Time
              </label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E5E2DD] text-xs font-bold text-[#18181B] focus:outline-none focus:border-[#F98748]"
              />
            </div>

            {/* Smart Optimal Time Chips */}
            <div>
              <p className="text-[11px] font-bold text-[#71717A] mb-1.5">
                Suggested Peak Engagement Slots:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SMART_SLOTS.map((slot) => (
                  <button
                    key={slot.value}
                    type="button"
                    onClick={() => setScheduledAt(slot.value)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${
                      scheduledAt === slot.value
                        ? 'bg-[#F98748] text-white border-[#F98748]'
                        : 'bg-white text-[#3F3F46] border-[#E7E4E0] hover:border-[#F98748]'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => submitPost('draft')}
                className="bg-white hover:bg-[#F6F6F7] text-[#18181B] border border-[#E5E2DD] rounded-full py-2.5 px-4 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all"
              >
                <Save className="w-3.5 h-3.5 text-[#52525B]" />
                Save Draft
              </button>

              <button
                type="button"
                onClick={() => submitPost('published')}
                className="bg-[#18181B] hover:bg-[#27272A] text-white rounded-full py-2.5 px-4 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all"
              >
                <Send className="w-3.5 h-3.5 text-[#38B6FF]" />
                Publish Now (Demo)
              </button>

              <button
                type="button"
                onClick={() => submitPost('scheduled')}
                className="col-span-2 btn-coral py-3 px-5 text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <CalendarIcon className="w-4 h-4" />
                {editingId ? 'Update Scheduled Post' : 'Add to Publishing Queue'}
              </button>
            </div>

            <p className="text-[10.5px] text-[#71717A] text-center leading-relaxed">
              Actions update your local Publishing Queue &amp; Content Calendar immediately without posting to external networks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
