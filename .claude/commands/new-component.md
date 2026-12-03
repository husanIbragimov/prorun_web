---
description: Yangi UI komponent qo'shish — to'g'ri qatlamga, dizayn tizimi bo'yicha
argument-hint: <komponent nomi va vazifasi>
---

Yangi komponent yarat: $ARGUMENTS

1. Avval mavjudini tekshir: `src/shared/ui/` (shadcn), `src/shared/components/`, `src/modules/*/components/`.
   Mavjudini kengaytirish (yangi `variant`) yangisini yozishdan afzal.
2. Joyni tanla:
   - Umumiy primitiv (tugma, input, modal…) → shadcn: `npx shadcn@latest add <nom>` → `src/shared/ui/`,
     so'ng ProRun tokenlariga moslashtir.
   - ProRun'ga xos, domensiz (EmptyState, PageHeader…) → `src/shared/components/`.
   - Domen ma'lumotini ko'rsatadi (musobaqa, yangilik…) → `src/modules/<domain>/components/`.
   - Faqat bitta sahifada → `src/pages/.../<page>/components/`.
3. Stil: faqat Tailwind token klasslari, variantlar `cva` bilan, klass birlashtirish `cn()` bilan.
4. Accessibility: haqiqiy `button`/`a`, ikonka-tugmada `aria-label`, bezak ikonkada `aria-hidden`, ≥ 44px.
5. `npm run build && npm run lint`.
