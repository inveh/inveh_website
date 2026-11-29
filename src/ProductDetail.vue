<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { productCategories } from './data/products'
import seo from './data/seo_list.json'
import { addToCartStore, isCartOpen } from './store/cart'

const route = useRoute()
const product = computed(() => productCategories.find(item => item.model_num === route.params.id))
const currentImageIndex = ref(0)
const quantity = ref(1)
const isDescriptionOpen = ref(true)

useHead(computed(() => {
  const item = product.value
  if (!item) return { title: 'Product Not Found – Inveh Lighting Solutions' }

  const sellingPrice = item.model_price - (item.discount || 0)
  const title = `${item.model_name} – ${seo.productTitleSuffix}`
  const description = item.description
    ? `${item.description} | Buy ${item.model_name} from Inveh Lighting Solutions.`
    : `Buy the ${item.model_name} ${seo.productDescriptionSuffix}. Starting at Rs. ${sellingPrice}.`
  const image = item.images[0]?.src
    ? `https://www.inveh.in${item.images[0].src}`
    : 'https://www.inveh.in/inveh_logo.webp'

  return {
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `https://www.inveh.in/product/${item.model_num}` },
      { property: 'og:title', content: `${item.model_name} – Inveh Lighting Solutions` },
      { property: 'og:description', content: item.description || seo.productDescriptionSuffix },
      { property: 'og:image', content: image },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: `${item.model_name} – Inveh Lighting Solutions` },
      { name: 'twitter:description', content: item.description || seo.productDescriptionSuffix },
      { name: 'twitter:image', content: image }
    ],
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: item.model_name,
        sku: item.model_num,
        description: item.description,
        image: item.images.map(img => `https://www.inveh.in${img.src}`),
        brand: { '@type': 'Brand', name: 'Inveh Lighting Solutions' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: sellingPrice,
          availability: 'https://schema.org/InStock',
          url: `https://www.inveh.in/product/${item.model_num}`,
          seller: { '@type': 'Organization', name: 'Inveh Lighting Solutions' }
        }
      })
    }]
  }
}))

const decrementQuantity = () => {
  if (quantity.value > 1) quantity.value--
}

const addToCart = () => {
  if (!product.value) return
  addToCartStore({
    model_name: product.value.model_name,
    model_num: product.value.model_num,
    model_price: product.value.model_price,
    discount: product.value.discount || 0,
    quantity: quantity.value
  })
  isCartOpen.value = true
}

const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`
</script>

<template>
  <div v-if="product" class="product-page wrap">
    <nav aria-label="Breadcrumb" class="breadcrumb-nav">
      <ol class="breadcrumb-list">
        <li><router-link to="/">Home</router-link></li>
        <li aria-current="page">{{ product.model_name }}</li>
      </ol>
    </nav>

    <div class="product-layout">
      <div class="product-gallery">
        <div class="thumbnails" v-if="product.images.length > 1">
          <button
            v-for="(image, index) in product.images"
            :key="image.src"
            type="button"
            class="thumbnail-button"
            :class="{ active: currentImageIndex === index }"
            :aria-label="`View ${product.model_name}, image ${index + 1}`"
            @click="currentImageIndex = index"
          >
            <img :src="image.src" :alt="`${product.model_name} – view ${index + 1}`" />
          </button>
        </div>
        <div class="main-image">
          <img
            v-if="product.images.length"
            :src="product.images[currentImageIndex]?.src"
            :alt="product.model_name"
          />
        </div>
      </div>

      <div class="product-details">
        <small class="product-sku">Handcrafted wooden lighting</small>
        <h1>{{ product.model_name }}</h1>
        <p class="product-model-number">SKU: {{ product.model_num }}</p>
        <div class="price-container" v-if="product.model_price > 0">
          <p class="product-price">
            <del v-if="product.discount > 0">{{ formatPrice(product.model_price) }}</del>
            {{ formatPrice(product.model_price - (product.discount || 0)) }}
          </p>
          <span class="tax-info">Tax included. Shipping calculated at checkout.</span>
        </div>

        <div class="quantity-selector">
          <label>Quantity</label>
          <div class="quantity-controls">
            <button type="button" aria-label="Decrease quantity" @click="decrementQuantity">−</button>
            <span aria-live="polite">{{ quantity }}</span>
            <button type="button" aria-label="Increase quantity" @click="quantity++">+</button>
          </div>
        </div>

        <button class="add-to-cart-btn" type="button" @click="addToCart">Add to cart</button>
        <p class="delivery-note">Handcrafted in Udumalpet · delivered across Tamil Nadu and Kerala</p>

        <div v-if="product.description" class="description-accordion">
          <button
            type="button"
            :aria-expanded="isDescriptionOpen"
            @click="isDescriptionOpen = !isDescriptionOpen"
          >
            <span>Description</span>
            <span>{{ isDescriptionOpen ? '−' : '+' }}</span>
          </button>
          <p v-show="isDescriptionOpen">{{ product.description }}</p>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="not-found wrap">
    <h1>Product not found</h1>
    <router-link class="back-link" to="/">← Back to collection</router-link>
  </div>
</template>

<style scoped>
.product-page {
  padding-top: 24px;
  padding-bottom: 80px;
}

.breadcrumb-nav {
  margin-bottom: 24px;
}

.breadcrumb-list {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 0;
  color: var(--mute);
  font-size: 13px;
  letter-spacing: .12em;
  list-style: none;
  text-transform: uppercase;
}

.breadcrumb-list li:not(:last-child)::after {
  margin-left: 8px;
  color: var(--wood);
  content: "›";
}

.breadcrumb-list a {
  color: var(--mute);
}

.breadcrumb-list a:hover,
.back-link:hover {
  color: var(--wood2);
}

.breadcrumb-list li[aria-current="page"] {
  color: var(--ink);
}

.product-layout {
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: start;
  gap: 48px;
}

.product-gallery {
  display: flex;
  height: min(66vh, 620px);
  min-height: 360px;
  gap: 14px;
  padding: 16px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 22px;
  background: radial-gradient(circle, var(--bg2), var(--bg));
}

.thumbnails {
  display: flex;
  flex: 0 0 64px;
  flex-direction: column;
  gap: 10px;
  max-height: 100%;
  overflow: auto;
}

.thumbnail-button {
  width: 64px;
  height: 84px;
  flex: none;
  padding: 0;
  overflow: hidden;
  border: 2px solid transparent;
  border-radius: 10px;
  background: transparent;
  opacity: .65;
  transition: opacity .2s, border-color .2s;
}

.thumbnail-button:hover,
.thumbnail-button.active {
  opacity: 1;
}

.thumbnail-button.active {
  border-color: var(--logo);
}

.thumbnail-button img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.main-image {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 12px;
  background: var(--bg2);
}

.main-image img {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  object-fit: contain;
  box-shadow: 0 22px 44px -24px rgb(0 0 0 / 45%);
}

.product-details {
  position: sticky;
  top: 100px;
  min-width: 0;
}

.product-sku {
  color: var(--mute);
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.product-details h1 {
  margin: 6px 0;
  font-size: clamp(40px, 6vw, 64px);
}

.product-model-number {
  margin: 0 0 18px;
  color: var(--mute);
  font-size: 12px;
  letter-spacing: .14em;
}

.price-container {
  margin-bottom: 22px;
}

.product-price {
  margin: 0 0 8px;
  color: var(--wood2);
  font: 500 32px/1.2 var(--serif);
}

.product-price del {
  margin-right: 8px;
  color: var(--mute);
  font-size: 20px;
}

.tax-info,
.delivery-note {
  color: var(--mute);
  font-size: 12px;
}

.quantity-selector {
  margin-bottom: 22px;
}

.quantity-selector label {
  display: block;
  margin-bottom: 10px;
  color: var(--mute);
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity-controls button {
  width: 36px;
  height: 36px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: transparent;
  font-size: 18px;
}

.quantity-controls span {
  min-width: 24px;
  text-align: center;
}

.add-to-cart-btn {
  width: 100%;
  padding: 14px 28px;
  border: 1px solid var(--ac);
  border-radius: 99px;
  background: var(--ac);
  color: var(--acink);
  font-size: 15px;
  font-weight: 500;
  transition: transform .25s, box-shadow .25s;
}

.add-to-cart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -10px rgb(0 0 0 / 40%);
}

.delivery-note {
  margin: 12px 0 24px;
}

.description-accordion {
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.description-accordion button {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0;
  border: 0;
  background: transparent;
  font-size: 18px;
  text-align: left;
}

.description-accordion button span:last-child {
  color: var(--wood2);
  font: 500 28px/1 var(--serif);
}

.description-accordion p {
  padding-bottom: 18px;
  color: var(--mute);
  line-height: 1.7;
}

.not-found {
  min-height: 50vh;
  padding-top: 50px;
}

.not-found h1 {
  font-size: 42px;
}

.back-link {
  color: var(--mute);
}

@media (max-width: 820px) {
  .product-layout {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .product-details {
    position: static;
  }
}

@media (max-width: 720px) {
  .product-gallery {
    height: auto;
    min-height: 0;
    flex-direction: column-reverse;
    padding: 12px;
    gap: 12px;
  }

  .thumbnails {
    flex-direction: row;
    align-self: center;
    max-width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
  }

  .thumbnail-button {
    width: 56px;
    height: 72px;
  }

  .main-image {
    width: 100%;
    height: min(58vh, 430px);
    flex: none;
  }

  .product-page {
    padding-top: 18px;
  }
}
</style>
