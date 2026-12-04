<div align="center">

<img src="docs/logo.png" alt="IWish logo" width="88" />

# IWish

**One wishlist for everything you want, from any store in the world.**

Create lists for birthdays, weddings, holidays or everyday shopping. Save products from any website, share them with the people you love, let friends reserve gifts in secret, and get a notification the moment something you want gets cheaper.

[**Live demo**](https://iwish-orpin.vercel.app/) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/bedirhanelcik/) &nbsp;·&nbsp; [GitHub](https://github.com/Bedirhanelcik) &nbsp;·&nbsp; [Contact](#contact)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

<img src="docs/screens/landing.png" alt="IWish home page" width="100%" />

</div>

### Watch the 19-second promo

https://github.com/user-attachments/assets/e1d38218-65d7-4967-bcbd-5797c5d3443e

---

## The story

Every birthday, the same thing happens: someone asks "what do you want?", and the answer is a mess of screenshots, browser tabs and links spread across a dozen shops. On the other side, friends end up buying the same gift, or something nobody needed.

IWish started as an answer to that small, very common problem. The idea was simple: **one place for every wish, whatever the occasion and whichever store it comes from**, built to feel as polished as the products people put on it.

What began as a student project grew into a complete product. It has accounts, social features, a gift-ideas catalog of real products, an AI gift assistant, price tracking with push notifications, and seven languages. It was designed, built and shipped end to end by one person.

## What you can do with IWish

| | |
| --- | --- |
| **Wishlists for any occasion** | Birthday, wedding, baby registry, Christmas, shopping or inspiration lists, each with its own cover, description and event countdown. |
| **Save from any store** | Paste a product link and the title, images and price are filled in automatically. You can also add items by hand or use the one-click "Add to IWish" browser button. |
| **Secret gift reservations** | Friends can reserve a gift so nobody buys it twice, and the surprise stays hidden from the list owner. |
| **Price-drop alerts** | IWish checks the prices of saved products every day and sends a push notification to your phone or computer when one gets cheaper. |
| **AI gift assistant** | Describe who you are shopping for and the assistant suggests real products from the catalog that fit the person, the occasion and the budget. |
| **Gift ideas & inspiration** | Hand-picked collections of real products from well-known brands, organized by occasion, budget and recipient. |
| **Social** | Follow friends, see an activity feed and upcoming occasions, and comment on or react to wishes. Public profiles live at `/u/username`. |
| **Privacy by design** | Every list can be public, link-only or private. Personal details stay private, and cookie consent is opt-in. |
| **Seven languages** | English, Türkçe, Español, Français, العربية (right-to-left), हिन्दी and 繁體中文. |
| **Works everywhere** | Responsive on phones, tablets and desktops, with light and dark themes. It can be installed to the home screen like an app. |

## A closer look

<table>
  <tr>
    <td width="50%"><img src="docs/screens/price-alerts.png" alt="Price-drop alerts" /><p align="center"><sub>Price-drop alerts with live price history</sub></p></td>
    <td width="50%"><img src="docs/screens/wishlist-types.png" alt="Wishlist types" /><p align="center"><sub>A list for every occasion</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screens/gift-ideas.png" alt="Gift ideas" /><p align="center"><sub>Curated gift ideas from real brands</sub></p></td>
    <td width="50%"><img src="docs/screens/inspiration.png" alt="Inspiration catalog" /><p align="center"><sub>Inspiration catalog with filters</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screens/landing-dark.png" alt="Dark mode" /><p align="center"><sub>Full dark mode</sub></p></td>
    <td width="50%"><img src="docs/screens/support.png" alt="Support page" /><p align="center"><sub>Support page that delivers messages straight to the inbox</sub></p></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screens/mobile.png" alt="IWish on mobile" width="260" />
  &nbsp;&nbsp;&nbsp;
  <img src="docs/screens/mobile-dark.png" alt="IWish on mobile, dark mode" width="260" />
</p>

## Built with

**Languages:** TypeScript, JavaScript, SQL, HTML and CSS

| Area | Technology |
| --- | --- |
| Front end | Next.js 16 (App Router), React 19, Tailwind CSS 4 |
| Back end | Next.js server routes, Supabase (PostgreSQL, authentication, file storage, realtime) |
| AI | Google Gemini for the gift assistant, grounded in the real product catalog |
| Notifications | Web Push for price-drop alerts on Android, iPhone and desktop |
| E-mail | Resend for support messages |
| Hosting | Vercel, with a daily scheduled job for price checks |
| Quality | Unit tests (Vitest), end-to-end security checks, ESLint and strict TypeScript |

### Engineering highlights

- **Security first.** Every database table is protected by row-level access rules. The link scraper is hardened against server-side request forgery, and every sensitive action is rate-limited.
- **Real data.** The gift catalog is built from real products published by brands themselves, with prices converted between currencies.
- **Accessible and international.** Keyboard-friendly components, right-to-left layout for Arabic and locale-aware prices and dates.
- **Performance.** Optimized images, deferred rendering of off-screen sections and animations that respect the "reduce motion" setting.

## Source code and license

This repository is a **showcase** of the project. The full source code is kept in a private repository.

A few self-contained excerpts are available in [`code-samples/`](code-samples) to show code style and quality: an animated SVG chart component, an accessible language menu, the Web Push hook and service worker, input validation and unit tests.

© 2026 Bedirhan Elçik. All rights reserved. The screenshots, design and text in this repository may not be copied, modified or redistributed without written permission. See [LICENSE](LICENSE).

Product names, logos and images shown in the screenshots belong to their respective owners and appear for demonstration purposes only.

## Contact

Interested in IWish, or in having a website or web app built for your business? I would be happy to talk.

- **LinkedIn:** [linkedin.com/in/bedirhanelcik](https://www.linkedin.com/in/bedirhanelcik/). Send me a direct message.
- **E-mail:** [bedrhanelck@outlook.com](mailto:bedrhanelck@outlook.com)
- **GitHub:** [github.com/Bedirhanelcik](https://github.com/Bedirhanelcik)

<div align="center">
<sub>Designed and developed by <b>Bedirhan Elçik</b></sub>
</div>
