import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
// GitHub Pages is served from /sintra-ai, but isolated Vercel previews
// have their own domain root. Never change the Pages production path.
const isPreviewHost = process.env.VERCEL_ENV === 'preview';
const previewBasePath = process.env.SINTRA_PREVIEW_BASE_PATH;
if (previewBasePath && !/^\/sintra-ai\/preview\/[a-z0-9-]+$/.test(previewBasePath)) {
  throw new Error('Invalid SINTRA_PREVIEW_BASE_PATH. Expected an isolated /sintra-ai/preview/<slug> path.');
}
const siteBase = previewBasePath || (isProd && !isPreviewHost ? '/sintra-ai' : '');
// Language edition: pt-BR at the site root, English at /en, Spanish at /es.
// scripts/build-all.mjs exports each edition and merges them into dist/.
const locale = ['en', 'es'].includes(process.env.PRACA_LOCALE) ? process.env.PRACA_LOCALE : 'pt';
const basePath = siteBase + (locale === 'pt' ? '' : `/${locale}`);

const nextConfig = {
  output: 'export',
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  distDir: locale === 'pt' ? 'dist' : `dist-${locale}`,
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_BASE: siteBase,
    NEXT_PUBLIC_LOCALE: locale,
    NEXT_PUBLIC_PREVIEW_MODE: previewBasePath ? '1' : '0',
  },
};

export default nextConfig;
