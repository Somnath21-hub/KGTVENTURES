export const heroMedia = {
  source: '/images/made-of-india-960.webp',
  landscape: '/images/made-of-india-960.webp 960w, /images/made-of-india-1280.webp 1280w, /images/made-of-india-1536.webp 1536w',
  portrait: '/images/made-of-india-portrait-420.webp 420w, /images/made-of-india-portrait-640.webp 640w, /images/made-of-india-portrait-820.webp 820w',
  social: '/images/made-of-india-1536.webp',
};

export const handloomMedia = {
  source: '/images/handloom-840.webp',
  srcSet: '/images/handloom-480.webp 480w, /images/handloom-840.webp 840w',
  alt: 'Hands guiding copper and cream silk threads across a wooden handloom',
};

export function avifSources(webpSources) {
  return webpSources.replaceAll('.webp', '.avif');
}
