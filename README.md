# Dareia Coffee x Thai Food: revamped site (Nuxt 3 + Tailwind)

    npm install && npm run dev

## Where to edit
- Menu data:       app/composables/useMenu.js  (photos: public/menu/<image>.webp, missing photos show a placeholder)
- Best-seller ring: app/components/BestsellerRing.vue  (`picks` list)
- Weekly rotation:  app/components/TodayPick.vue       (`week` list)
- Passport:         app/components/Passport.vue        (GOAL, REWARD, secret WORDS)
- Colours:          tailwind.config.js (chili red, paper white, leaf green)
- WhatsApp number:  app/composables/useCart.js
