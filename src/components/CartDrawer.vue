<script setup lang="ts">
import { ref } from 'vue';
import { cart, isCartOpen, type CartItem, clearCart } from '../store/cart';

const showUserForm = ref(false);
const userName = ref('');
const userEmail = ref('');
const userPhone = ref('');

const closeCart = () => {
  isCartOpen.value = false;
  setTimeout(() => {
    showUserForm.value = false;
    userName.value = '';
    userEmail.value = '';
    userPhone.value = '';
  }, 300);
};

const getItemTotal = (item: CartItem) => {
  if (!item.model_price || item.model_price <= 0) return 'N/A';
  return `₹${((item.model_price - (item.discount || 0)) * item.quantity).toLocaleString('en-IN')}`;
};

const proceedToCheckout = () => {
  showUserForm.value = true;
};

const handleClearAll = () => {
  if (confirm('Are you sure you want to clear all items from your cart?')) {
    clearCart();
  }
};

const submitOrderViaWhatsApp = () => {
  if (!userName.value) {
    alert('Please enter your name to submit the order.');
    return;
  }
  if (!userEmail.value && !userPhone.value) {
    alert('Please provide at least one contact method (Email or Phone).');
    return;
  }

  let grandTotal = 0;
  let grandTotalQty = 0;
  const itemsDetails = cart.map((item) => {
    const finalPrice = item.model_price > 0 ? item.model_price - (item.discount || 0) : 0;
    const lineTotal = finalPrice * item.quantity;
    grandTotal += lineTotal;
    grandTotalQty += item.quantity;

    const priceText = item.model_price > 0 && finalPrice > 0 ? `Rs. ${finalPrice}` : 'N/A';
    const totalText = item.model_price > 0 && finalPrice > 0 ? `Rs. ${lineTotal}` : 'N/A';
    return `• *${item.model_name}*\n  SKU: ${item.model_num}\n  Qty: ${item.quantity} | Price: ${priceText} | Total: ${totalText}`;
  }).join('\n\n');

  let message = `*INVEH LIGHTING SOLUTIONS - NEW ORDER REQUEST*\n\n`;
  message += `*Customer Details:*\n`;
  message += `• *Name:* ${userName.value}\n`;
  if (userEmail.value) message += `• *Email:* ${userEmail.value}\n`;
  if (userPhone.value) message += `• *Phone:* ${userPhone.value}\n`;
  message += `\n*Order Items:*\n${itemsDetails}\n\n`;
  message += `*Total Quantity:* ${grandTotalQty}\n`;
  message += `*Grand Total:* Rs. ${grandTotal}\n\n`;
  message += 'Please confirm my order. Thank you!';

  const whatsappWindow = window.open(`https://wa.me/919487741183?text=${encodeURIComponent(message)}`, '_blank');
  if (!whatsappWindow) {
    alert('Could not open WhatsApp. Please allow pop-ups for this site and try again. Your cart has not been cleared.');
    return;
  }

  clearCart();
  closeCart();
};
</script>

<template>
  <div class="cart-overlay" :class="{ open: isCartOpen }" @click="closeCart"></div>
  <aside class="cart-drawer" :class="{ open: isCartOpen }" aria-label="Shopping cart" :aria-hidden="!isCartOpen" :inert="!isCartOpen">
    <header class="cart-header">
      <h2>Your cart</h2>
      <button class="close-btn" type="button" aria-label="Close cart" @click="closeCart">×</button>
    </header>

    <div class="cart-items" v-if="cart.length > 0 && !showUserForm">
      <div class="cart-item" v-for="item in cart" :key="item.model_num">
        <div class="item-info">
          <h3>{{ item.model_name }}</h3>
          <p>SKU: {{ item.model_num }}</p>
        </div>
        <div class="item-meta">
          <span class="item-quantity">Qty: {{ item.quantity }}</span>
          <div class="drawer-price-info">
            <del v-if="item.discount > 0 && item.model_price > 0">₹{{ item.model_price.toLocaleString('en-IN') }}</del>
            <span class="item-price">{{ getItemTotal(item) }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="cart-items form-container" v-else-if="cart.length > 0 && showUserForm">
      <h3 class="form-title">Contact Details</h3>
      <p class="form-desc">Please provide your name and at least one contact method (email or phone) to submit your order via WhatsApp.</p>

      <div class="form-group">
        <label for="customer-name">Name *</label>
        <input id="customer-name" v-model="userName" type="text" placeholder="Your name" required />
      </div>
      <div class="form-group">
        <label for="customer-email">Email (or phone)</label>
        <input id="customer-email" v-model="userEmail" type="email" placeholder="Your email" />
      </div>
      <div class="form-group">
        <label for="customer-phone">Phone number (or email)</label>
        <input id="customer-phone" v-model="userPhone" type="tel" placeholder="Your phone number" />
      </div>
    </div>

    <div class="empty-cart-msg" v-else>Your cart is currently empty.</div>

    <footer class="cart-footer" v-if="cart.length > 0">
      <button class="checkout-btn" type="button" v-if="!showUserForm" @click="proceedToCheckout">Proceed to checkout</button>
      <button class="checkout-btn" type="button" v-else @click="submitOrderViaWhatsApp">Submit order via WhatsApp</button>
      <button class="clear-btn" type="button" v-if="!showUserForm" @click="handleClearAll">Clear all</button>
    </footer>
  </aside>
</template>

<style scoped>
.cart-overlay {
  position: fixed;
  z-index: 30;
  inset: 0;
  background: rgb(0 0 0 / 40%);
  opacity: 0;
  pointer-events: none;
  transition: opacity .3s;
}

.cart-overlay.open {
  opacity: 1;
  pointer-events: auto;
}

.cart-drawer {
  position: fixed;
  z-index: 31;
  inset: 0 0 0 auto;
  display: flex;
  width: min(400px, 100%);
  flex-direction: column;
  padding: calc(20px + env(safe-area-inset-top, 0px)) 22px calc(20px + env(safe-area-inset-bottom, 0px));
  background: var(--bg);
  box-shadow: -2px 0 22px rgb(0 0 0 / 12%);
  transform: translateX(100%);
  transition: transform .4s cubic-bezier(.2, .7, .2, 1);
}

.cart-drawer.open {
  transform: none;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}

.cart-header h2 {
  margin: 0;
  font-size: 30px;
}

.close-btn {
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: var(--mute);
  font-size: 28px;
  line-height: 1;
}

.cart-items {
  flex: 1;
  margin: 16px 0;
  overflow: auto;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  font-size: 14px;
}

.item-info h3 {
  margin: 0 0 4px;
  font: 500 18px/1.2 var(--serif);
}

.item-info p {
  margin: 0;
  color: var(--mute);
  font-size: 12px;
}

.item-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.item-quantity {
  color: var(--mute);
  white-space: nowrap;
}

.drawer-price-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  white-space: nowrap;
}

.drawer-price-info del {
  color: var(--mute);
  font-size: 11px;
}

.item-price {
  color: var(--logo);
  font-weight: 600;
}

.empty-cart-msg {
  margin-top: 40px;
  color: var(--mute);
  text-align: center;
}

.cart-footer {
  padding-top: 18px;
  border-top: 1px solid var(--line);
}

.checkout-btn,
.clear-btn {
  width: 100%;
  padding: 13px 18px;
  border: 1px solid var(--ac);
  border-radius: 99px;
  background: var(--ac);
  color: var(--acink);
  font-size: 14px;
  font-weight: 500;
  transition: .2s;
}

.checkout-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 18px -10px rgb(0 0 0 / 45%);
}

.clear-btn {
  margin-top: 10px;
  border-color: var(--line);
  background: transparent;
  color: var(--ink);
}

.clear-btn:hover {
  border-color: var(--ink);
}

.form-title {
  margin: 0 0 5px;
  font: 500 28px/1.2 var(--serif);
}

.form-desc {
  margin: 0 0 20px;
  color: var(--mute);
  font-size: 13px;
}

.form-group {
  margin-bottom: 14px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: var(--mute);
  font-size: 12px;
}

.form-group input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--card);
  color: var(--ink);
  font: inherit;
}

.form-group input:focus {
  outline: 2px solid var(--wood);
  outline-offset: 1px;
}
</style>
