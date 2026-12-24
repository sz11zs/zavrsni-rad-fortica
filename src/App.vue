<template>
  <a href="#sadrzaj" class="skip-link">{{ t('preskoci') }}</a>
  <NavBar />
  <main id="sadrzaj" tabindex="-1">
    <RouterView />
  </main>
   <PodnozjeStranice />
   <KupnjaProzor />
   <PanelPristupacnosti />
</template>

<script setup>
import { watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import PodnozjeStranice from './components/PodnozjeStranice.vue'
import KupnjaProzor from './components/KupnjaProzor.vue'
import PanelPristupacnosti from './components/PanelPristupacnosti.vue'
import NavBar from './components/NavBar.vue'

const { t, locale } = useI18n()
const route = useRoute()

// nakon promjene stranice premjesti fokus na <main>,
// da čitač zaslona počne čitati novu stranicu
watch(
  () => route.path,
  async (nova, stara) => {
    if (!stara) return // ne pri prvom učitavanju
    await nextTick()
    document.getElementById('sadrzaj')?.focus()
  }
)
// pri promjeni jezika: <html lang>, naslov kartice i pamćenje odabira – WCAG 3.1.1
watch(
  [locale, () => route.meta.naslov],
  ([jezik, naslov]) => {
    document.documentElement.lang = jezik
    if (naslov) document.title = `${t(naslov)} – Fortica`
    try {
      localStorage.setItem('jezik', jezik)
    } catch {}
  },
  { immediate: true }
)
</script>