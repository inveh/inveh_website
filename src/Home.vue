<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { productCategories } from './data/products'
import seo from './data/seo_list.json'
import { addToCartStore, isCartOpen } from './store/cart'

const router = useRouter()
const selectedCategory = ref('All')
const lampIsDimmed = ref(false)
const name = ref('')
const phone = ref('')
const projectType = ref('Home')
const projectDetails = ref('')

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

const selectCategory = (category: string) => {
  selectedCategory.value = category

  const anchor = document.getElementById('collection-categories-anchor')
  if (!anchor) return

  const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 76
  window.scrollTo({
    top: window.scrollY + anchor.getBoundingClientRect().top - headerBottom,
    behavior: 'smooth'
  })
}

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

const submitEnquiry = () => {
  const message = [
    '*INVEH LIGHTING SOLUTIONS - NEW ENQUIRY*',
    '',
    `*Name:* ${name.value}`,
    `*Phone:* ${phone.value}`,
    `*Project type:* ${projectType.value}`,
    `*Project details:* ${projectDetails.value || 'Not provided'}`
  ].join('\n')

  window.open(
    `https://wa.me/919487741183?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer'
  )
}
</script>

<template>
  <main id="top">
    <section class="hero wrap" aria-label="Inveh Lighting">
      <div class="hero-copy">
        <div class="eyebrow">Handcrafted in Udumalpet</div>
        <h1>Light, shaped <em>by hand.</em></h1>
        <p>Pine wood and acrylic lamps that turn a room into a mood. For homes, hotels, restaurants and designers across Tamil Nadu and Kerala.</p>
        <div class="hero-actions">
          <router-link class="btn" to="/#collection">Explore the collection</router-link>
          <router-link class="btn outline" to="/#projects">Start a project</router-link>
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

        <div id="collection-categories-anchor" aria-hidden="true"></div>
        <div class="category-chips" aria-label="Filter products by category">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="category-chip"
            :class="{ active: selectedCategory === category }"
            :aria-pressed="selectedCategory === category"
            @click="selectCategory(category)"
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
                <div class="product-pricing">
                  <small class="product-sku">SKU: {{ product.model_num }}</small>
                  <span v-if="product.model_price > 0" class="product-price">
                    <del v-if="product.discount > 0">{{ formatPrice(product.model_price) }}</del>
                    {{ formatPrice(product.model_price - (product.discount || 0)) }}
                  </span>
                </div>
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

    <section id="contact" class="contact-page wrap">
      <div class="enquiry-layout">
        <header class="contact-heading">
          <h1>Tell us about<br>your space.</h1>
          <p>Share a few details and we will reply on WhatsApp with ideas and a quote.</p>
          <p class="service-area">Udumalpet, Tamil Nadu<br>Serving Tamil Nadu & Kerala</p>
        </header>

        <form class="enquiry-form" @submit.prevent="submitEnquiry">
          <input v-model="name" name="name" type="text" placeholder="Your name" aria-label="Your name" autocomplete="name" required />
          <input v-model="phone" name="phone" type="tel" placeholder="Phone number" aria-label="Phone number" autocomplete="tel" inputmode="tel" required />
          <select v-model="projectType" name="projectType" aria-label="Project type">
            <option>Home</option>
            <option>Hotel / Resort</option>
            <option>Restaurant / Cafe</option>
            <option>Interior decorator / Architect</option>
            <option>Nameboard / Custom order</option>
          </select>
          <textarea v-model="projectDetails" name="message" rows="4" placeholder="Describe your project" aria-label="Describe your project"></textarea>
          <button class="enquiry-submit" type="submit">Send enquiry via WhatsApp</button>
        </form>
      </div>

      <div class="contact-grid">
        <section class="contact-card">
          <span class="contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M4 4h16v12H8l-4 4z" /></svg>
          </span>
          <h2>Reach us at</h2>
          <a href="mailto:info@inveh.in">info@inveh.in</a>
          <a href="tel:+919487741183">+91 94877 41183</a>
        </section>

        <section class="contact-card">
          <span class="contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></svg>
          </span>
          <h2>Visit us at</h2>
          <p>Inveh Lighting Solutions,<br>10A1, Poompugar Nagar, Dhali Road,<br>Udumalpet - 642 154,<br>Tamil Nadu, India.</p>
          <a
            class="map-link"
            href="https://www.google.com/maps/search/?api=1&query=Inveh+Lighting+Solutions%2C+10A1+Poompugar+Nagar%2C+Dhali+Road%2C+Udumalpet+642154"
            target="_blank"
            rel="noopener"
          >
            View on Google Maps
          </a>
        </section>

        <section class="contact-card">
          <span class="contact-icon registration-icon" aria-hidden="true">01</span>
          <h2>Legal Registration Details</h2>
          <p>GST: GSTIN 33JUHPK5441R1ZX</p>
          <p>MSME: UDYAM-TN-28-0165965</p>
          <p>Subject to Udumalpet Jurisdiction</p>
        </section>
      </div>

      <div class="map-widget">
        <iframe
          title="Inveh Lighting Solutions Location"
          src="https://www.google.com/maps?q=Inveh%20Lighting%20Solutions%2C%20Udumalpet%2C%20Tamil%20Nadu%2C%20India&output=embed"
          width="350"
          height="350"
          style="border: 0"
          allowfullscreen
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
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
  position: sticky;
  top: calc(76px + env(safe-area-inset-top, 0px));
  z-index: 19;
  display: flex;
  gap: 8px;
  margin-bottom: 30px;
  padding: 8px 0;
  background: var(--bg);
  flex-wrap: wrap;
}

.category-chip {
  flex: 0 0 auto;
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

.product-pricing {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}

.product-sku {
  color: var(--mute);
  font-size: 11px;
  font-weight: 400;
  letter-spacing: .08em;
}

.product-price {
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

.contact-page {
  padding-top: 40px;
  padding-bottom: 80px;
  scroll-margin-top: 16px;
}

.enquiry-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  gap: 56px;
  margin-bottom: 48px;
}

.contact-heading {
  padding-top: 4px;
}

.contact-heading h1 {
  margin: 0;
  font-size: clamp(34px, 5vw, 56px);
}

.contact-heading p {
  max-width: 520px;
  margin: 18px 0 0;
  color: var(--mute);
}

.contact-heading .service-area {
  margin-top: 24px;
}

.enquiry-form {
  display: grid;
  gap: 14px;
}

.enquiry-form input,
.enquiry-form select,
.enquiry-form textarea {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--card);
  color: var(--ink);
  font: inherit;
}

.enquiry-form textarea {
  resize: vertical;
}

.enquiry-form input:focus,
.enquiry-form select:focus,
.enquiry-form textarea:focus {
  outline: 2px solid var(--wood);
  outline-offset: 1px;
}

.enquiry-submit {
  padding: 14px 24px;
  border: 1px solid var(--ac);
  border-radius: 99px;
  background: var(--ac);
  color: var(--acink);
  font-size: 15px;
  font-weight: 500;
  transition: transform .25s, box-shadow .25s;
}

.enquiry-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -10px rgb(0 0 0 / 40%);
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.contact-card {
  padding: 28px 24px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--card);
}

.contact-icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  margin-bottom: 20px;
  border-radius: 50%;
  background: var(--bg2);
  color: var(--logo);
}

.contact-icon svg {
  width: 21px;
  height: 21px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.registration-icon {
  color: var(--wood2);
  font: italic 500 24px/1 var(--serif);
}

.contact-card h2 {
  margin: 0 0 12px;
  font-size: 26px;
}

.contact-card p,
.contact-card a {
  display: block;
  margin: 0 0 8px;
  color: var(--mute);
  font-size: 14px;
  line-height: 1.7;
}

.contact-card a:hover {
  color: var(--wood2);
}

.contact-card .map-link {
  display: inline-block;
  width: fit-content;
  margin-top: 8px;
  padding: 8px 15px;
  border: 1px solid var(--line);
  border-radius: 99px;
  color: var(--ink);
}

.map-widget {
  width: min(100%, 720px);
  height: 350px;
  margin: 32px auto 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--bg2);
}

.map-widget iframe {
  display: block;
  width: 100%;
  height: 100%;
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

  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .enquiry-layout {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .enquiry-form {
    order: -1;
  }

  section {
    padding: 64px 0;
  }

  .hero {
    padding-top: 30px;
    padding-bottom: 30px;
  }

  .contact-page {
    padding-top: 28px;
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
  .lamp-stage * {
    animation: none;
  }
}
</style>
