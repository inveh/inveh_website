<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { productCategories } from './data/products'
import seo from './data/seo_list.json'
import { addToCartStore, isCartOpen } from './store/cart'
import Contact from './Contact.vue'

const router = useRouter()
const selectedCategory = ref('All')
const lampIsDimmed = ref(false)

const catalog = computed(() => {
  let category = 'Collection'
  return productCategories.map(product => {
    if (product.title) category = product.title.replace(/\s+Models$/, '')
    return { product, category }
  })
})

const categories = computed(() => ['All', ...new Set(catalog.value.map(item => item.category))])
const filteredProducts = computed(() => selectedCategory.value === 'All'
  ? catalog.value
  : catalog.value.filter(item => item.category === selectedCategory.value))

const goToProduct = (sku: string) => {
  router.push({ name: 'Product', params: { id: sku } })
}

const addToCart = (product: (typeof productCategories)[number]) => {
  addToCartStore({
    model_name: product.model_name,
    model_num: product.model_num,
    model_price: product.model_price,
    discount: product.discount || 0,
    quantity: 1
  })
  isCartOpen.value = true
}

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`
</script>

<template>
  <main id="top">
    <section class="hero wrap" aria-label="Inveh Lighting">
      <div class="hero-copy">
        <div class="eyebrow">Handcrafted in Udumalpet</div>
        <h1>Light, shaped <em>by hand.</em></h1>
        <p>Pine wood and acrylic lamps that turn a room into a mood. For homes, hotels, restaurants and designers across Tamil Nadu and Kerala.</p>
        <div class="hero-actions">
          <a class="btn" href="#collection">Explore the collection</a>
          <router-link class="btn outline" to="/#contact">Start a project</router-link>
        </div>
      </div>

      <button
        class="lamp-stage"
        :class="{ dimmed: lampIsDimmed }"
        type="button"
        :aria-pressed="!lampIsDimmed"
        aria-label="Tap to change lamp brightness"
        @click="lampIsDimmed = !lampIsDimmed"
      >
        <svg viewBox="0 0 400 560" aria-hidden="true">
          <defs>
            <radialGradient id="hero-halo">
              <stop offset="0" stop-color="#ffd98a" stop-opacity=".9" />
              <stop offset=".55" stop-color="#ffcf75" stop-opacity=".32" />
              <stop offset="1" stop-color="#ffd98a" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="hero-light">
              <stop offset="0" stop-color="#fff6d6" />
              <stop offset=".5" stop-color="#ffd98a" />
              <stop offset="1" stop-color="#f0a940" />
            </radialGradient>
            <linearGradient id="hero-wood" x1="0" x2="1">
              <stop offset="0" stop-color="#7a4d27" />
              <stop offset=".5" stop-color="#c58d55" />
              <stop offset="1" stop-color="#7a4d27" />
            </linearGradient>
            <g id="lamp-rings" fill="none">
              <ellipse cx="200" cy="320" rx="14" ry="120" />
              <ellipse cx="200" cy="320" rx="44" ry="120" />
              <ellipse cx="200" cy="320" rx="76" ry="120" />
              <ellipse cx="200" cy="320" rx="102" ry="120" />
              <ellipse cx="200" cy="320" rx="120" ry="120" />
            </g>
          </defs>
          <g class="lamp-swing">
            <line x1="200" y1="0" x2="200" y2="172" stroke="currentColor" stroke-width="2" opacity=".55" />
            <circle class="lamp-halo" cx="200" cy="320" r="230" fill="url(#hero-halo)" />
            <circle cx="200" cy="320" r="116" fill="#2b1a0d" opacity=".25" />
            <circle class="lamp-glow" cx="200" cy="320" r="116" fill="url(#hero-light)" />
            <use href="#lamp-rings" stroke="#6b4222" stroke-width="12" />
            <use href="#lamp-rings" stroke="url(#hero-wood)" stroke-width="8" />
            <use href="#lamp-rings" stroke="#f0cf9a" stroke-width="1.6" opacity=".7" transform="translate(-2.5 0)" />
            <path d="M176 172h48v34q0 8-8 8h-32q-8 0-8-8z" fill="#3a2414" />
            <path d="M168 204h64l-8 20h-48z" fill="#2c1b0e" />
          </g>
          <circle class="lamp-dot" cx="200" cy="470" r="3.5" fill="#f7c04a" />
          <text class="lamp-caption" x="200" y="494">{{ lampIsDimmed ? 'TAP TO LIGHT' : 'TAP TO DIM' }}</text>
        </svg>
        <span class="lamp-hint">Tap to change the glow</span>
      </button>
    </section>

    <section id="about" class="about-section">
      <div class="wrap">
        <div class="section-heading centered">
          <h2>Where nature meets<br>craftsmanship.</h2>
          <p>Each piece is cut from premium pine, engineered wood and acrylic, blending modern manufacturing with artisanal warmth.</p>
        </div>
        <div class="stats">
          <div><strong>40+</strong><span>Original designs</span></div>
          <div><strong>2</strong><span>States served</span></div>
          <div><strong>100%</strong><span>Customisable</span></div>
          <div><strong>LED</strong><span>Warm, efficient glow</span></div>
        </div>
      </div>
    </section>

    <section id="collection" class="collection-section">
      <div class="wrap">
        <div class="section-heading">
          <h2>The Collection</h2>
          <p>A selection from our range of handcrafted lamps.</p>
        </div>

        <div class="category-chips" aria-label="Filter products by category">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="category-chip"
            :class="{ active: selectedCategory === category }"
            :aria-pressed="selectedCategory === category"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <div class="product-grid">
          <article v-for="{ product, category } in filteredProducts" :key="product.model_num" class="product-card">
            <button class="product-photo" type="button" @click="goToProduct(product.model_num)" :aria-label="`View ${product.model_name}`">
              <img
                v-if="product.images.length > 0"
                :src="product.images[0]!.src"
                :alt="`${product.model_name} – handcrafted wooden LED lamp by Inveh Lighting`"
                loading="lazy"
                width="400"
                height="500"
              />
            </button>
            <div class="product-info">
              <small>{{ category }}</small>
              <h3><button type="button" @click="goToProduct(product.model_num)">{{ product.model_name }}</button></h3>
              <div class="product-row">
                <span v-if="product.model_price > 0">
                  <del v-if="product.discount > 0">{{ formatPrice(product.model_price) }}</del>
                  {{ formatPrice(product.model_price - (product.discount || 0)) }}
                </span>
                <button class="add-button" type="button" @click="addToCart(product)">Add</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="projects" class="projects-section">
      <div class="wrap">
        <div class="section-heading centered">
          <h2>{{ seo.serviceHeading }}</h2>
          <p>{{ seo.serviceIntro }}</p>
        </div>
        <div class="service-grid">
          <article v-for="(service, index) in seo.services" :key="service.title" class="service-card">
            <i>{{ String(index + 1).padStart(2, '0') }}</i>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <Contact />
  </main>
</template>

<style scoped>
main {
  padding-top: 0;
}

section {
  padding: 96px 0;
}

.hero {
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: 20px;
  min-height: calc(100svh - 76px);
  padding-top: 30px;
  padding-bottom: 30px;
}

.eyebrow {
  margin-bottom: 18px;
  color: var(--logo);
  font-size: 12px;
  letter-spacing: .22em;
  text-transform: uppercase;
}

.hero h1 {
  max-width: 650px;
  font-size: clamp(44px, 7vw, 92px);
}

.hero h1 em {
  color: var(--wood2);
  font-style: italic;
}

.hero-copy > p {
  max-width: 440px;
  margin: 22px 0 32px;
  color: var(--mute);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn {
  display: inline-block;
  padding: 14px 28px;
  border: 1px solid var(--ac);
  border-radius: 99px;
  background: var(--ac);
  color: var(--acink);
  font-size: 15px;
  font-weight: 500;
  transition: transform .25s, box-shadow .25s;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -10px rgb(0 0 0 / 40%);
}

.btn.outline {
  margin-left: 0;
  border-color: var(--ink);
  background: transparent;
  color: var(--ink);
}

.lamp-stage {
  position: relative;
  display: grid;
  height: min(78vh, 620px);
  grid-template-rows: minmax(0, 1fr);
  place-items: start center;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.lamp-stage svg {
  width: min(100%, 420px);
  height: 100%;
  overflow: visible;
}

.lamp-swing {
  transform-origin: 200px 0;
  animation: swing 7s ease-in-out infinite;
}

.lamp-halo {
  opacity: .75;
  transform-origin: 200px 320px;
  animation: breathe 5s ease-in-out infinite;
}

.lamp-glow {
  opacity: .8;
  transition: opacity .5s;
}

.lamp-stage.dimmed .lamp-halo {
  opacity: .18;
}

.lamp-stage.dimmed .lamp-glow {
  opacity: .18;
}

.lamp-caption {
  fill: var(--mute);
  font: 600 11px var(--sans);
  letter-spacing: .16em;
  text-anchor: middle;
}

.lamp-dot {
  transform-box: fill-box;
  transform-origin: center;
  animation: pulse 2s ease-in-out infinite;
}

.lamp-hint {
  position: absolute;
  top: 57%;
  left: calc(50% + min(100%, 420px) * .37);
  color: var(--mute);
  font-size: 11px;
  letter-spacing: .14em;
  text-transform: uppercase;
  writing-mode: vertical-rl;
}

.lamp-hint::before {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-bottom: 12px;
  border-radius: 50%;
  background: var(--sun);
  content: "";
  animation: pulse 2s ease-in-out infinite;
}

.about-section,
.projects-section {
  background: var(--bg2);
}

.about-section {
  background: var(--navy);
  color: #f4efe6;
}

.projects-section {
  background: var(--navy);
  color: #f4efe6;
}

.about-section .section-heading p,
.about-section .stats span {
  color: #aab3cf;
}

.projects-section .section-heading p {
  color: #aab3cf;
}

.projects-section .service-card {
  color: var(--ink);
}

.about-section .stats {
  border-color: #2b3a6b;
}

.about-section .stats strong {
  color: var(--sun);
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 44px;
}

.section-heading h2 {
  font-size: clamp(34px, 5vw, 56px);
}

.section-heading p {
  max-width: 380px;
  color: var(--mute);
}

.section-heading.centered {
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-top: 50px;
  padding-top: 30px;
  border-top: 1px solid var(--line);
  text-align: center;
}

.stats strong {
  display: block;
  font: 500 44px/1.1 var(--serif);
}

.stats strong::after {
  display: block;
  width: 26px;
  height: 3px;
  margin: 6px auto 8px;
  border-radius: 3px;
  background: var(--sun);
  content: "";
}

.stats span {
  color: var(--mute);
  font-size: 13px;
}

.category-chips {
  display: flex;
  gap: 8px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.category-chip {
  padding: 8px 18px;
  border: 1px solid var(--line);
  border-radius: 99px;
  background: transparent;
  color: var(--mute);
  font-size: 14px;
  transition: .2s;
}

.category-chip:hover {
  border-color: var(--ink);
  color: var(--ink);
}

.category-chip.active {
  border-color: var(--ac);
  background: var(--ac);
  color: var(--acink);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 22px;
}

.product-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--card);
  transition: transform .35s cubic-bezier(.2, .7, .2, 1), box-shadow .35s;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 40px -26px rgb(60 40 10 / 50%);
}

.product-photo {
  display: grid;
  width: 100%;
  aspect-ratio: 1 / 1;
  place-items: center;
  overflow: hidden;
  padding: 0;
  border: 0;
  background: radial-gradient(circle at 50% 45%, var(--bg2), var(--bg));
}

.product-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 55%;
  transition: transform .5s;
}

.product-card:hover .product-photo img {
  transform: scale(1.06);
}

.product-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px 18px;
}

.product-info > small {
  color: var(--mute);
  font-size: 11px;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.product-info h3 {
  margin: 0;
  font-size: 23px;
}

.product-info h3 button {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  text-align: left;
}

.product-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: 12px;
}

.product-row > span {
  color: var(--logo);
  font-weight: 600;
}

.product-row del {
  margin-right: 5px;
  color: var(--mute);
  font-size: 12px;
  font-weight: 400;
}

.add-button {
  padding: 8px 16px;
  border: 1px solid var(--ink);
  border-radius: 99px;
  background: transparent;
  font-size: 13px;
  transition: .2s;
}

.add-button:hover {
  background: var(--ac);
  color: var(--acink);
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 22px;
}

.service-card {
  position: relative;
  padding: 30px 26px;
  border-radius: 18px;
  background: var(--card);
}

.service-card::before {
  position: absolute;
  top: 0;
  left: 26px;
  width: 36px;
  height: 3px;
  border-radius: 0 0 3px 3px;
  background: var(--logo);
  content: "";
}

.service-card i {
  color: var(--logo);
  font: italic 500 34px/1 var(--serif);
}

.service-card h3 {
  margin: 8px 0;
  font-size: 25px;
}

.service-card p {
  margin: 0;
  color: var(--mute);
  font-size: 15px;
}

@keyframes swing {
  0%, 100% { transform: rotate(-2.2deg); }
  50% { transform: rotate(2.2deg); }
}

@keyframes breathe {
  0%, 100% { transform: scale(1.04); }
  50% { transform: scale(.94); }
}

@keyframes pulse {
  50% { transform: scale(1.5); opacity: .5; }
}

@media (max-width: 820px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .lamp-stage {
    order: -1;
    height: min(50vh, 400px);
  }

  .section-heading.centered {
    align-items: center;
  }

  .section-heading:not(.centered) {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 720px) {
  section {
    padding: 64px 0;
  }

  .hero {
    padding-top: 30px;
    padding-bottom: 30px;
  }

  .hero h1 {
    font-size: 46px;
  }

  .hero-copy > p {
    margin: 16px 0 24px;
  }

  .hero-actions {
    display: grid;
  }

  .hero-actions .btn {
    width: 100%;
    text-align: center;
  }

  .lamp-hint {
    display: none;
  }

  .stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .category-chips {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin-right: -18px;
    padding-right: 18px;
    scrollbar-width: none;
  }

  .category-chips::-webkit-scrollbar {
    display: none;
  }

  .category-chip {
    flex: none;
    padding: 10px 18px;
  }
}

@media (max-width: 560px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .product-info {
    padding: 12px 12px 14px;
  }

  .product-info h3 {
    font-size: 19px;
  }

  .product-info > small {
    font-size: 10px;
  }

  .add-button {
    padding: 7px 12px;
  }
}

@media (hover: none) {
  .product-card:hover {
    transform: none;
    box-shadow: none;
  }

  .product-card:hover .product-photo img {
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lamp-stage *,
  .lamp-stage::before,
  .lamp-hint::before {
    animation: none;
  }
}
</style>
