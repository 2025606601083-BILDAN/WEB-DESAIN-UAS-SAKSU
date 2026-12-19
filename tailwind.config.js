/* Konfigurasi build Tailwind CSS (CLI). Token mengacu ke css/style.css.
   Build ulang: npx tailwindcss@3 -c tailwind.config.js -i src/tailwind.css -o css/tailwind.css --minify
   preflight dimatikan: reset dasar sudah ada di css/style.css. */
module.exports = {
  content: ['./*.html', './js/**/*.js'],
  corePlugins: { preflight: false },
  theme: {
    screens: { sm: '600px', md: '768px', lg: '1024px', xl: '1280px' },
    extend: {
      colors: {
        bg: 'var(--bg)', surface: 'var(--surface)', raised: 'var(--raised)',
        ink: 'var(--text)', muted: 'var(--muted)', line: 'var(--line)',
        accent: 'var(--accent)', link: 'var(--lnk)', band: 'var(--band)',
        canvas: '#5E5E5E', mist: '#E3E1E0', beige: '#E2DCCD', cream: '#F2F0F0'
      },
      spacing: { xxs: '4px', xs: '16px', sm: '20px', md: '32px', lg: '104px' },
      maxWidth: { page: '1280px' },
      fontSize: { body: ['15px', { lineHeight: '1.4' }] }
    }
  }
};
