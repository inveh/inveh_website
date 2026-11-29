import { createRouter, createWebHistory } from 'vue-router';
import Layout from './Layout.vue';
import Home from './Home.vue';
import ProductDetail from './ProductDetail.vue';
import seo from './data/seo_list.json';

const scrollPositions = new Map();

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(savedPosition), 50);
      });
    }
    if (to.hash) {
      if (to.hash === '#top') {
        return { top: 0, behavior: 'smooth' };
      }
      if (to.hash === '#collection') {
        const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 76;
        return { el: '#collection-categories-anchor', top: Math.ceil(headerBottom), behavior: 'smooth' };
      }
      return to.hash === '#contact'
        ? { el: to.hash, top: 75, behavior: 'smooth' }
        : { el: to.hash, behavior: 'smooth' };
    }
    return new Promise((resolve) => {
      setTimeout(() => {
        if (to.path === '/') {
          resolve({ top: scrollPositions.get('/') || 0, behavior: 'auto' });
        } else {
          resolve({ top: 0, behavior: 'auto' });
        }
      }, 50);
    });
  },
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          name: 'Home',
          component: Home,
          meta: {
            title: seo.siteTitle,
            description: seo.siteDescription
          }
        },
        {
          path: 'product/:id',
          name: 'Product',
          component: ProductDetail,
          // Title is set dynamically in ProductDetail.vue using the product name
        },
        {
          path: 'contact',
          redirect: { name: 'Home', hash: '#contact' }
        },
        {
          path: 'Contact',
          redirect: { name: 'Home', hash: '#contact' },
        },
      ],
    },
  ],
});

// Save Home scroll position before leaving Home route
router.beforeEach((to, from) => {
  if (from.path === '/' && typeof window !== 'undefined') {
    scrollPositions.set('/', window.scrollY);
  }
  return true;
});

router.afterEach((to) => {
  if (to.path !== '/' && typeof window !== 'undefined') {
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  }
});

export default router;
