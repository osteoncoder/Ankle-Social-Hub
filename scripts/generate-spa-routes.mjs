import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const indexHtml = path.join(distDir, 'index.html');

if (fs.existsSync(indexHtml)) {
  // 404 fallback + pre-generated static SPA entry directories so direct URL refreshes
  // on Render Static Sites work even before custom rewrite rules are configured.
  fs.copyFileSync(indexHtml, path.join(distDir, '404.html'));

  const spaRoutes = [
    'login',
    'register',
    'forgot-password',
    'dashboard',
    'create-post',
    'channels',
    'calendar',
    'queue',
    'analytics',
    'settings',
  ];

  for (const route of spaRoutes) {
    const routeDir = path.join(distDir, route);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.copyFileSync(indexHtml, path.join(routeDir, 'index.html'));
  }

  console.log(`Generated SPA static route entry points (${spaRoutes.length} routes + 404.html) in dist/`);
}
