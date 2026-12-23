import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about.html',
        panoramicFilm: 'panoramic-window-film-home.html',
        residential: 'residential-window-film-los-angeles.html',
        commercial: 'commercial-window-film-los-angeles.html',
        safety: 'safety-security-window-film-los-angeles.html',
        antigraffiti: 'anti-graffiti-window-film-los-angeles.html',
        decorative: 'decorative-privacy-window-film-los-angeles.html',
        smartfilm: 'smart-film-installation-los-angeles.html',
        storefront: 'storefront-window-protection-los-angeles.html',
        ourwork: 'our-work.html',
        upstairsRoom: 'clear-window-film-upstairs-room.html',
        backyardSafetyGuide: 'safety-security-film-backyard-windows-patio-doors.html',
        interiorFadingGuide: 'window-film-interior-fading.html',
        filmReplacement: 'storefront-anti-graffiti-film-replacement.html',
        hollywoodStorefront: 'hollywood-storefront-glass-restoration.html',
        privacy: 'privacy-policy.html',
        terms: 'terms-and-conditions.html',
        // Standalone, script-free pages for carrier A2P review. They carry
        // their own inline styles and share nothing with the app bundle.
        a2pOptIn: 'a2p-opt-in.html',
        a2pPrivacy: 'a2p-privacy.html',
        a2pTerms: 'a2p-terms.html',
        admin: 'admin.html',
      },
    },
  },
})