import { createRouter, createWebHistory } from 'vue-router'
import i18n from '../i18n'
import HomeView from '../views/HomeView.vue'
import PovijestView from '../views/PovijestView.vue'
import GusariView from '../views/GusariView.vue'
import KuleView from '../views/KuleView.vue'
import IzjavaView from '../views/IzjavaView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'pocetna', component: HomeView, meta: { naslov: 'naslovi.pocetna' } },
    { path: '/povijest-omisa', name: 'povijest', component: PovijestView, meta: { naslov: 'naslovi.povijest' } },
    { path: '/omiski-gusari', name: 'gusari', component: GusariView, meta: { naslov: 'naslovi.gusari' } },
    { path: '/gusarske-kule', name: 'kule', component: KuleView, meta: { naslov: 'naslovi.kule' } },
    { path: '/izjava-o-pristupacnosti', name: 'izjava', component: IzjavaView, meta: { naslov: 'izjava.naslov' } }
  ],
  // nakon prelaska na novu stranicu pomakni se na vrh
  scrollBehavior() {
    return { top: 0 }
  }
})

// nakon svakog prelaska promijeni naslov kartice preglednika (WCAG 2.4.2)
router.afterEach((to) => {
  const t = i18n.global.t
  document.title = `${t(to.meta.naslov)} – Fortica`
})

export default router