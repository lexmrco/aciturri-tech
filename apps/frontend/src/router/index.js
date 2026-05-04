import {
  createRouter,
  createWebHistory
} from 'vue-router'

const DashboardView = () =>
  import('../views/DashboardView.vue')

const ProductsView = () =>
  import('../views/ProductsView.vue')

const routes = [

  {
    path: '/',
    name: 'dashboard',
    component: DashboardView
  },

  {
    path: '/products',
    name: 'products',
    component: ProductsView
  }
]

const router = createRouter({

  history: createWebHistory(),

  routes
})

export default router