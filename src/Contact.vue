<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const phone = ref('')
const projectType = ref('Home')
const projectDetails = ref('')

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
</template>

<style scoped>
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

@media (max-width: 820px) {
  .enquiry-layout {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .enquiry-form {
    order: -1;
  }

  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .contact-page {
    padding-top: 28px;
  }
}
</style>
