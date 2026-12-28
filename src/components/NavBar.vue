<template>
  <header class="navbar-fortica">
   <nav :aria-label="t('nav.oznaka')" class="omotac d-flex align-items-center justify-content-between">

      <!-- Hamburger: samo na mobitelu -->
      <button
        ref="gumbIzbornik"
        type="button"
        class="btn-ikona d-lg-none"
        :aria-expanded="otvoren ? 'true' : 'false'"
        aria-controls="mobilni-izbornik"
        :aria-label="otvoren ? t('nav.zatvori') : t('nav.otvori')"
        @click="prebaci"
      >
        <span aria-hidden="true">{{ otvoren ? '✕' : '☰' }}</span>
      </button>

      <!-- Poveznice: na desktopu uvijek vidljive, na mobitelu kao izbornik preko ekrana -->
      <ul id="mobilni-izbornik" class="nav-popis" :class="{ otvoren }">
        <li><RouterLink to="/" @click="zatvori">{{ t('nav.pocetna') }}</RouterLink></li>
        <li><RouterLink to="/povijest-omisa" @click="zatvori">{{ t('nav.povijest') }}</RouterLink></li>
        <li><RouterLink to="/omiski-gusari" @click="zatvori">{{ t('nav.gusari') }}</RouterLink></li>
        <li><RouterLink to="/gusarske-kule" @click="zatvori">{{ t('nav.kule') }}</RouterLink></li>
        <li class="d-lg-none"><button type="button" class="btn-kupi" @click="kupiIzIzbornika">{{ t('nav.kupiKartu') }}</button></li>
      </ul>
          <div class="nav-desno">
        <button
          type="button"
          class="btn-jezik"
          :lang="drugiJezik"
          :aria-label="drugiJezik === 'en' ? 'English' : 'Hrvatski'"
          @click="locale = drugiJezik"
        >
          <Globe :size="20" aria-hidden="true" />
          {{ drugiJezik.toUpperCase() }}
        </button>
        <button type="button" class="btn-kupi d-none d-lg-inline-block" @click="otvoriKupnju">{{ t('nav.kupiKartu') }}</button>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { otvoriKupnju } from '../kupnja.js'
import { Globe } from 'lucide-vue-next'
const { t, locale } = useI18n()
const drugiJezik = computed(() => (locale.value === 'hr' ? 'en' : 'hr'))

const otvoren = ref(false)
const gumbIzbornik = ref(null)

function prebaci() {
  otvoren.value = !otvoren.value
}

function zatvori() {
  otvoren.value = false
}
// Kupnja iz mobilnog izbornika: zatvori izbornik, fokus na hamburger, otvori prozor
function kupiIzIzbornika() {
  zatvori()
  gumbIzbornik.value?.focus()
  otvoriKupnju({ currentTarget: gumbIzbornik.value })
}

// Tipka Esc zatvara izbornik i vraća fokus na gumb
function naTipku(e) {
  if (e.key === 'Escape' && otvoren.value) {
    zatvori()
    gumbIzbornik.value?.focus()
  }
}

onMounted(() => document.addEventListener('keydown', naTipku))
onBeforeUnmount(() => document.removeEventListener('keydown', naTipku))
</script>

<style scoped>
.navbar-fortica {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  background-color: rgba(15, 42, 61, 0.4); /* navy #0F2A3D s 40 % neprozirnosti */
  padding: 0.75rem 0;
}

.nav-popis {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-popis a {
  color: #fff;
  text-decoration: none;
  padding: 0.5rem 0;
  display: inline-block;
}

.nav-popis a:hover {
  text-decoration: underline;
}

.nav-popis a[aria-current='page'] {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}

.btn-ikona {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.75rem;
  width: 44px;
  height: 44px;
  line-height: 1;
  position: relative;
  z-index: 20; /* ostaje iznad otvorenog izbornika */
}

.btn-kupi {
  background-color: var(--terakota);
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 0.6rem 1.5rem;
  font-weight: 700;
  min-height: 44px;
}

.navbar-fortica :focus-visible {
  outline-color: #fff;
}

/* ===== Mobitel (ispod 992 px) ===== */
@media (max-width: 991.98px) {
    .navbar-fortica {
    padding: 0.25rem 0;
  }
  .nav-popis {
    display: none;
  }

  .nav-popis.otvoren {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    position: fixed;
    inset: 0;
    background-color: var(--navy);
    z-index: 10;
    font-size: 1.25rem;
  }
}
.nav-desno {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.btn-jezik {
  min-width: 44px; /* WCAG 2.5.8 */
  min-height: 44px;
  padding: 0 0.5rem;
  border: none;
  background: none;
  color: #fff;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.btn-jezik:hover {
  text-decoration: underline;
}
</style>