export const heroMedia = {
  source: '/images/kgt-group-960.webp',
  landscape: '/images/kgt-group-960.webp 960w, /images/kgt-group-1280.webp 1280w, /images/kgt-group-1536.webp 1536w',
  portrait: '/images/kgt-group-portrait-420.webp 420w, /images/kgt-group-portrait-640.webp 640w, /images/kgt-group-portrait-820.webp 820w',
  social: '/images/kgt-group-1536.webp',
  alt: 'An Indian sandstone courtyard with woven silk and Thekua on a wooden display',
};

export const handloomMedia = {
  source: '/images/handloom-840.webp',
  srcSet: '/images/handloom-480.webp 480w, /images/handloom-840.webp 840w',
  alt: 'Hands guiding copper and cream silk threads across a wooden handloom',
};

export function avifSources(webpSources) {
  return webpSources.replaceAll('.webp', '.avif');
}
