import { createRouter, createWebHistory } from "vue-router"

import AdminProducts from "../pages/AdminProducts.vue"
import Home from "../pages/Home.vue"
import Products from "../pages/Products.vue"
import ProductDetail from "../pages/ProductDetail.vue"
import Cart from "../pages/Cart.vue"
import Login from "../pages/Login.vue"
import UserOrder from "../pages/UserOrder.vue"
import OrderTracking from "../pages/OrderTracking.vue"

const routes = [
  { path: "/", component: Home },
  { path: "/produits", component: Products },
  { path: "/admin", component: AdminProducts},
  { path: "/produits/:id", component: ProductDetail },
  { path: "/panier", component: Cart },
  { path: "/connexion", component: Login },
  { path: "/mes-commandes", component: UserOrder },
  { path: "/suivi-commande", component: OrderTracking },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router