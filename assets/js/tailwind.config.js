// Tailwind CDN runtime config.
// Must load AFTER the Tailwind CDN <script> tag and BEFORE style.css is relied upon,
// since it extends the `tailwind` global exposed by the CDN build.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: '#0A0E14',
        panel: '#0D1420',
        es: { DEFAULT: '#E8B95C', dim: '#8A6E3B' },
        en: { DEFAULT: '#4FD1C5', dim: '#2F7A72' },
        mist: '#8A93A6',
        fog: '#E7E9EE',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
};
