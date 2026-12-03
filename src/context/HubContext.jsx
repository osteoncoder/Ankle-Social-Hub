import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_CHANNELS,
  INITIAL_POSTS,
  INITIAL_ACTIVITY,
  INITIAL_USER_PROFILE,
} from '../data/mockData';

const HubContext = createContext(null);

const STORAGE_KEYS = {
  channels: 'ankle_hub_channels_v1',
  posts: 'ankle_hub_posts_v1',
  activities: 'ankle_hub_activities_v1',
  user: 'ankle_hub_user_v1',
};

function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function HubProvider({ children }) {
  const [channels, setChannels] = useState(() => loadStored(STORAGE_KEYS.channels, INITIAL_CHANNELS));
  const [posts, setPosts] = useState(() => loadStored(STORAGE_KEYS.posts, INITIAL_POSTS));
  const [activities, setActivities] = useState(() => loadStored(STORAGE_KEYS.activities, INITIAL_ACTIVITY));
  const [user, setUser] = useState(() => loadStored(STORAGE_KEYS.user, INITIAL_USER_PROFILE));

  // 'demo' shows full clearly-labelled realistic demo dataset; 'sandbox_empty' previews fresh unpopulated state
  const [dataViewMode, setDataViewMode] = useState('demo');
  const [isLoadingSkeleton, setIsLoadingSkeleton] = useState(false);

  // Shared modals & composer handoff
  const [composerSeed, setComposerSeed] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.channels, JSON.stringify(channels));
    } catch {}
  }, [channels]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts));
    } catch {}
  }, [posts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.activities, JSON.stringify(activities));
    } catch {}
  }, [activities]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {}
  }, [user]);

  const addToast = useCallback((title, description = '', tone = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const triggerSkeletonRefresh = useCallback((ms = 550) => {
    setIsLoadingSkeleton(true);
    setTimeout(() => setIsLoadingSkeleton(false), ms);
  }, []);

  const logActivity = useCallback((entry) => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        time: 'Just now',
        ...entry,
      },
      ...prev,
    ]);
  }, []);

  // Channel actions
  const toggleChannelStatus = useCallback(
    (channelId, nextStatus) => {
      setChannels((prev) =>
        prev.map((ch) => {
          if (ch.id !== channelId) return ch;
          const resolved = nextStatus || (ch.status === 'connected' ? 'disconnected' : 'connected');
          const syncLabel =
            resolved === 'connected'
              ? 'Synced just now (Demo)'
              : resolved === 'reauth'
              ? 'Token expires soon (Demo)'
              : 'Not connected';
          logActivity({
            type: 'channel',
            title: `${ch.accountName} ${resolved === 'connected' ? 'connected' : 'disconnected'}`,
            detail: `Simulated frontend channel state updated (${ch.handle})`,
            platform: ch.platform,
          });
          addToast(
            resolved === 'connected' ? `${ch.accountName} Connected` : `${ch.accountName} Disconnected`,
            resolved === 'connected'
              ? 'Demo channel ready for scheduling & previews (no real OAuth call made).'
              : 'Channel paused in local demo workspace.',
            resolved === 'connected' ? 'success' : 'info'
          );
          return { ...ch, status: resolved, lastSynced: syncLabel };
        })
      );
    },
    [addToast, logActivity]
  );

  const updateChannelSettings = useCallback(
    (channelId, patch) => {
      setChannels((prev) => prev.map((ch) => (ch.id === channelId ? { ...ch, ...patch } : ch)));
      addToast('Channel Preferences Saved', 'Updated schedule window & publishing rules in demo state.');
    },
    [addToast]
  );

  // Post actions
  const savePost = useCallback(
    (postInput) => {
      const isExisting = Boolean(postInput.id && posts.some((p) => p.id === postInput.id));
      const cleanPost = {
        ...postInput,
        id: postInput.id || `post-${Date.now()}`,
        author: postInput.author || user.name,
        campaign: postInput.campaign || 'General Social',
        customizations: postInput.customizations || {},
      };

      if (cleanPost.status === 'published' && !cleanPost.metrics) {
        cleanPost.publishedAt = new Date().toISOString();
        cleanPost.metrics = { likes: 124, comments: 18, shares: 9, impressions: '2.4K (Simulated)' };
      }

      setPosts((prev) => (isExisting ? prev.map((p) => (p.id === cleanPost.id ? cleanPost : p)) : [cleanPost, ...prev]));

      const actionWord =
        cleanPost.status === 'draft'
          ? 'Saved draft'
          : cleanPost.status === 'published'
          ? 'Simulated publish for'
          : isExisting
          ? 'Updated schedule for'
          : 'Scheduled';

      logActivity({
        type: cleanPost.status === 'failed' ? 'failed' : cleanPost.status,
        title: `${actionWord} "${cleanPost.title || cleanPost.caption.slice(0, 36)}"`,
        detail: `${cleanPost.platforms.length} platform(s) · Demo Workspace`,
        platform: cleanPost.platforms[0] || 'instagram',
      });

      addToast(
        cleanPost.status === 'draft'
          ? 'Draft Saved to Queue'
          : cleanPost.status === 'published'
          ? 'Simulated Publish Complete'
          : 'Post Scheduled Successfully',
        cleanPost.status === 'published'
          ? 'Frontend-only demo: post added to Published history without external API calls.'
          : 'Synced to Publishing Queue and Content Calendar.',
        'success'
      );

      return cleanPost;
    },
    [posts, user.name, logActivity, addToast]
  );

  const reschedulePost = useCallback(
    (postId, scheduledAt) => {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                scheduledAt,
                status: 'scheduled',
                errorReason: undefined,
              }
            : p
        )
      );
      addToast('Post Rescheduled', `Updated slot to ${new Date(scheduledAt).toLocaleString()} (Demo).`);
    },
    [addToast]
  );

  const publishNowDemo = useCallback(
    (postId) => {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                status: 'published',
                publishedAt: new Date().toISOString(),
                errorReason: undefined,
                metrics: p.metrics || { likes: 248, comments: 31, shares: 19, impressions: '4.8K (Demo)' },
              }
            : p
        )
      );
      addToast(
        'Published in Demo Mode',
        'Moved to Published tab. Ready for real social API hookup in backend phase.'
      );
    },
    [addToast]
  );

  const retryFailedPost = useCallback(
    (postId) => {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                status: 'scheduled',
                errorReason: undefined,
                scheduledAt: new Date(Date.now() + 2 * 3600 * 1000).toISOString().slice(0, 16),
              }
            : p
        )
      );
      // Also ensure X channel is marked connected if it was reauth
      setChannels((prev) =>
        prev.map((ch) => (ch.status === 'reauth' ? { ...ch, status: 'connected', lastSynced: 'Re-verified just now (Demo)' } : ch))
      );
      addToast('Retry Queued (Demo)', 'Simulated token & media fix applied; post queued for +2 hours.');
    },
    [addToast]
  );

  const duplicatePost = useCallback(
    (postId) => {
      const target = posts.find((p) => p.id === postId);
      if (!target) return;
      const copy = {
        ...target,
        id: `post-${Date.now()}`,
        title: `${target.title} (Copy)`,
        status: 'draft',
        metrics: undefined,
        errorReason: undefined,
      };
      setPosts((prev) => [copy, ...prev]);
      addToast('Duplicated to Drafts', `"${copy.title}" is ready to edit.`);
    },
    [posts, addToast]
  );

  const deletePost = useCallback(
    (postId) => {
      setPosts((prev) => prev.filter((p) => p.id !== postId));
      addToast('Post Removed', 'Removed item from local demo workspace.', 'info');
    },
    [addToast]
  );

  const updateUser = useCallback(
    (patch) => {
      setUser((prev) => ({ ...prev, ...patch }));
      addToast('Settings Updated', 'Your workspace & profile preferences have been saved.');
    },
    [addToast]
  );

  const resetDemoWorkspace = useCallback(() => {
    setChannels(INITIAL_CHANNELS);
    setPosts(INITIAL_POSTS);
    setActivities(INITIAL_ACTIVITY);
    setUser(INITIAL_USER_PROFILE);
    setDataViewMode('demo');
    triggerSkeletonRefresh(500);
    addToast('Demo Workspace Restored', 'All sample channels, queued posts, and analytics restored to defaults.');
  }, [addToast, triggerSkeletonRefresh]);

  // Global keyboard shortcut for ⌘K or Ctrl+K (and Alt+F) search modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === 'k' || e.key.toLowerCase() === 'f')) {
        // Only intercept Cmd+F if not typing inside an input/textarea, or always intercept Cmd+K
        const tag = document.activeElement?.tagName;
        if (e.key.toLowerCase() === 'k' || (tag !== 'INPUT' && tag !== 'TEXTAREA')) {
          e.preventDefault();
          setIsSearchOpen((v) => !v);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visiblePosts = dataViewMode === 'demo' ? posts : posts.filter((p) => String(p.id).startsWith('post-17'));
  const visibleChannels =
    dataViewMode === 'demo'
      ? channels
      : channels.map((c) => ({ ...c, status: 'disconnected', followers: '0', queuedCount: 0, lastSynced: 'Not connected' }));

  return (
    <HubContext.Provider
      value={{
        channels: visibleChannels,
        rawChannels: channels,
        posts: visiblePosts,
        rawPosts: posts,
        activities: dataViewMode === 'demo' ? activities : [],
        user,
        dataViewMode,
        setDataViewMode,
        isLoadingSkeleton,
        triggerSkeletonRefresh,
        composerSeed,
        setComposerSeed,
        isSearchOpen,
        setIsSearchOpen,
        isUpgradeOpen,
        setIsUpgradeOpen,
        toasts,
        addToast,
        dismissToast,
        toggleChannelStatus,
        updateChannelSettings,
        savePost,
        reschedulePost,
        publishNowDemo,
        retryFailedPost,
        duplicatePost,
        deletePost,
        updateUser,
        resetDemoWorkspace,
      }}
    >
      {children}
    </HubContext.Provider>
  );
}

export function useHub() {
  const ctx = useContext(HubContext);
  if (!ctx) throw new Error('useHub must be used within HubProvider');
  return ctx;
}
