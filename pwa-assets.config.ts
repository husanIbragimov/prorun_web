import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// PWA ikonkalari favicon.svg dan yasaladi: `npm run pwa:icons`
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    // favicon.ico qo'lda tayyorlangan — qayta yozilmasin
    transparent: { ...minimal2023Preset.transparent, favicons: [] },
    // Android maskable va iOS ikonkalarida burchaklarni tizim kesadi — fon brend yashil bilan to'ldiriladi
    maskable: { sizes: [512], padding: 0.1, resizeOptions: { background: '#009D52' } },
    apple: { sizes: [180], padding: 0.1, resizeOptions: { background: '#009D52' } },
  },
  images: ['public/favicon.svg'],
})
