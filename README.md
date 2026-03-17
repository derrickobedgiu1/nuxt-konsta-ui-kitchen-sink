# Nuxt Konsta UI Kitchen Sink

**[Live Preview](https://nuxt-konsta-ui.obedgiu.me/)**

> **Note:** Konsta UI is designed for mobile interfaces. When viewing on a desktop browser, use your browser's responsive/device mode (DevTools > Toggle Device Toolbar) or a chrome extension tool like [Mobile Simulator](https://chromewebstore.google.com/detail/mobile-simulator-responsi/ckejmhbmlajgoklhgbapkiccekfoccmk?hl=en) to get the intended experience.

## What is this?

This is a kitchen sink demo that serves as both a reference and a starting point for building mobile apps with Konsta UI and Nuxt.

## What is Konsta UI?

[Konsta UI](https://konstaui.com) is a free and open-source mobile UI component library built with Tailwind CSS. It provides pixel-perfect iOS and Material Design components for Vue, React, and Svelte, giving web apps a truly native look and feel without requiring a native runtime. It as a way to build mobile-quality interfaces using just web frameworks and meta frameworks like Nuxt.

## Why Nuxt?

Konsta UI's official kitchen sink demos exist for plain Vue, React, and Svelte, but not for [Nuxt](https://nuxt.com). This project ports the full Vue kitchen sink to Nuxt, adapting it to Nuxt conventions. If you're building a Nuxt mobile app and want native-feeling mobile UI, this can be your starting point of reference.

## Tech Stack Used

| Technology                                       | Role                             |
|--------------------------------------------------|----------------------------------|
| [Nuxt 4](https://nuxt.com)                       | Vue meta-framework (SPA mode)    |
| [Vue 3](https://vuejs.org)                       | Composition API                  |
| [Konsta UI 5](https://konstaui.com)              | iOS & Material Design components |
| [Tailwind CSS 4](https://tailwindcss.com)        | Utility-first styling            |
| [Framework7 Icons](https://framework7.io/icons/) | iOS-style icons                  |
| [TypeScript](https://www.typescriptlang.org)     | Type safety                      |

## Getting Started

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Deployment

The demo link above is for deployment on Cloudflare Workers. You can check the **deploy** branch for the wrangler configurations and Nuxthub configurations.

## License

MIT
