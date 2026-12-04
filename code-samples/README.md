# Code samples

A few self-contained excerpts from the IWish source code, shared to show code style and quality.
They are **not a runnable project**: the full application lives in a private repository.

| File | What it shows |
| --- | --- |
| `components/PriceChartCard.tsx` | Animated price-history card: SVG path drawing, a dot riding the line, a price counter, all paused off-screen and static for "reduce motion" |
| `components/LanguageSwitcher.tsx` | Accessible language menu (listbox, keyboard navigation, RTL-aware) for 7 languages |
| `components/usePush.ts` | React hook that manages Web Push permission and subscription states across browsers, including iPhone home-screen apps |
| `lib/format.ts` | Locale-aware price formatting and parsing of prices written in many international formats |
| `lib/push-shared.ts` | Push helpers: price-drop percentage, VAPID key decoding, endpoint validation |
| `lib/support.ts` | Support form validation (Zod), HTML escaping and e-mail header injection protection |
| `public/sw.js` | Service worker that shows price-drop notifications and opens the right page on click |
| `styles/price-chart.css` | The CSS animations behind the price card |
| `tests/*.test.ts` | Unit tests (Vitest) for the formatting and push helpers |

© 2026 Bedirhan Elçik. All rights reserved. See [LICENSE](../LICENSE).
