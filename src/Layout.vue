<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { cart, isCartOpen } from './store/cart';
import CartDrawer from './components/CartDrawer.vue';

const cartTotal = computed(() => cart.reduce((total, item) => total + item.quantity, 0));
const isScrolled = ref(false);

const openCart = () => {
  isCartOpen.value = true;
};

const updateScrollState = () => {
  isScrolled.value = window.scrollY > 24;
};

onMounted(() => {
  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollState);
});
</script>

<template>
  <div class="layout-wrapper">
    <header class="site-header" :class="{ 'is-scrolled': isScrolled || $route.path !== '/' }">
      <div class="wrap header-inner">
        <nav class="desktop-nav" aria-label="Main navigation">
          <router-link to="/#collection">Shop</router-link>
          <router-link to="/#projects">Projects</router-link>
          <router-link to="/#contact">Enquire</router-link>
        </nav>

        <router-link to="/" class="brand-logo" aria-label="Inveh home">
          <svg class="brand-mark" viewBox="0 0 100 60" fill="currentColor" aria-hidden="true">
            <polygon points="50,4 47,19 53,19" />
            <polygon points="34,7 37,21 43,19" />
            <polygon points="66,7 57,19 63,21" />
            <polygon points="20,16 31,26 35,21" />
            <polygon points="80,16 65,21 69,26" />
            <polygon points="11,29 28,34 30,28" />
            <polygon points="89,29 70,28 72,34" />
            <polygon points="18,43 31,40 29,34" />
            <polygon points="82,43 71,34 69,40" />
            <rect x="18" y="50" width="64" height="3.2" />
            <rect x="36" y="56" width="28" height="3.2" />
          </svg>
          <span>inVeh</span>
        </router-link>

        <div class="header-actions">
          <button class="cart-button" type="button" aria-label="Open shopping cart" @click="openCart">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h3l2 12h11l2-8H7" />
              <circle cx="10" cy="20" r="1.4" />
              <circle cx="18" cy="20" r="1.4" />
            </svg>
            Cart <span class="cart-count">{{ cartTotal }}</span>
          </button>
        </div>
      </div>
    </header>

    <div class="main-content">
      <router-view />
    </div>

    <footer class="site-footer">
      <div class="wrap footer-bottom">
        <span>© 2026 Inveh Lighting Solutions</span>
        <span>Handcrafted wooden LED lamps</span>
      </div>
    </footer>

    <nav class="mobile-nav" aria-label="Quick navigation">
      <router-link to="/" aria-label="Home">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8v10H3z" /></svg>
        <span>Home</span>
      </router-link>
      <router-link to="/#collection" aria-label="Shop">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
        <span>Shop</span>
      </router-link>
      <router-link to="/#contact" aria-label="Enquire">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H8l-4 4z" /></svg>
        <span>Enquire</span>
      </router-link>
      <button type="button" aria-label="Open cart" @click="openCart">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h3l2 12h11l2-8H7" /><circle cx="10" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg>
        <span>Cart</span>
        <span v-if="cartTotal" class="mobile-cart-count">{{ cartTotal }}</span>
      </button>
    </nav>

    <CartDrawer />
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Manrope:wght@300;400;500;600&display=swap');

:root {
  --bg: #faf8f5;
  --bg2: #f1ede6;
  --ink: #1d1b18;
  --mute: #6b665e;
  --line: #e3ded5;
  --wood: #c9a273;
  --wood2: #a9794a;
  --glow: #ffd98a;
  --card: #fff;
  --ac: #0f1d44;
  --acink: #faf8f5;
  --navy: #0f1d44;
  --sun: #f7c04a;
  --logo: #0f1d44;
  --serif: "Cormorant Garamond", Georgia, serif;
  --sans: "Manrope", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  box-sizing: border-box;
  padding-top: env(safe-area-inset-top, 0px);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #15130f;
    --bg2: #1c1a15;
    --ink: #f3eee6;
    --mute: #a49d90;
    --line: #2f2b24;
    --card: #201d18;
    --ac: #f3eee6;
    --acink: #15130f;
    --logo: #f3eee6;
  }
}

:root[data-theme="dark"] {
  --bg: #15130f;
  --bg2: #1c1a15;
  --ink: #f3eee6;
  --mute: #a49d90;
  --line: #2f2b24;
  --card: #201d18;
  --ac: #f3eee6;
  --acink: #15130f;
  --logo: #f3eee6;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 92px;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font: 400 16px/1.65 var(--sans);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

h1, h2, h3 {
  font-family: var(--serif);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -.01em;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.wrap {
  width: min(100% - 44px, 1180px);
  margin: 0 auto;
}

.layout-wrapper {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.site-header {
  position: fixed;
  inset: env(safe-area-inset-top, 0px) 0 auto;
  z-index: 20;
  background: transparent;
  transition: background .35s, backdrop-filter .35s;
}

.site-header.is-scrolled {
  background: color-mix(in srgb, var(--bg) 84%, transparent);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid color-mix(in srgb, var(--line) 75%, transparent);
}

.header-inner {
  height: 76px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

.desktop-nav {
  display: flex;
  gap: 28px;
  color: var(--mute);
  font-size: 14px;
}

.desktop-nav a:hover,
.desktop-nav a.router-link-active {
  color: var(--ink);
}

.brand-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  line-height: 1;
  color: var(--logo);
  font-size: 15px;
  font-weight: 700;
}

.brand-mark {
  width: 46px;
  height: 28px;
  color: var(--sun);
}

.header-actions {
  justify-self: end;
}

.cart-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border: 1px solid var(--ink);
  border-radius: 99px;
  background: transparent;
  font-size: 14px;
  transition: .25s;
}

.cart-button:hover {
  color: var(--acink);
  background: var(--ac);
}

.cart-button svg,
.mobile-nav svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.cart-count {
  display: inline-grid;
  min-width: 20px;
  height: 20px;
  place-items: center;
  border-radius: 99px;
  background: var(--sun);
  color: var(--navy);
  font-size: 11px;
}

.main-content {
  flex: 1;
  padding-top: 76px;
}

.site-footer {
  padding: 22px 0;
  background: var(--navy);
  color: #aab3cf;
  font-size: 14px;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.mobile-nav {
  display: none;
}

@media (max-width: 720px) {
  body {
    padding-bottom: calc(68px + env(safe-area-inset-bottom, 0px));
  }

  .wrap {
    width: min(100% - 36px, 1180px);
  }

  .desktop-nav,
  .header-actions {
    display: none;
  }

  .header-inner {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .mobile-nav {
    position: fixed;
    inset: auto 0 0;
    z-index: 25;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding: 6px 6px calc(6px + env(safe-area-inset-bottom, 0px));
    border-top: 1px solid var(--line);
    background: color-mix(in srgb, var(--bg) 88%, transparent);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }

  .mobile-nav a,
  .mobile-nav button {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 6px 0;
    border: 0;
    background: transparent;
    color: var(--mute);
    font-size: 11px;
    -webkit-tap-highlight-color: transparent;
  }

  .mobile-nav svg {
    width: 22px;
    height: 22px;
  }

  .mobile-nav .router-link-active,
  .mobile-nav a:active,
  .mobile-nav button:active {
    color: var(--logo);
  }

  .mobile-cart-count {
    position: absolute;
    top: 0;
    left: 54%;
    display: grid;
    min-width: 16px;
    height: 16px;
    place-items: center;
    padding: 0 4px;
    border-radius: 99px;
    background: var(--sun);
    color: var(--navy);
    font-size: 10px;
    font-weight: 600;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
</style>
