<template>
  <HeroSlika :src="heroSlika" :alt="t('gusari.heroAlt')" polozaj="center 20%" />

  <div class="omotac">
    <div class="podstranica">
      <h1>{{ t('naslovi.gusari') }}</h1>
      <p>{{ t('gusari.uvod') }}</p>

      <!-- Knezovi Kačići – grb lijevo, tekst desno -->
      <section aria-labelledby="kacici-naslov">
        <h2 id="kacici-naslov">{{ t('gusari.kacici.naslov') }}</h2>
        <div class="grb-raspored">
          <img :src="grbSlika" :alt="t('gusari.kacici.grbAlt')" class="grb" />
          <div>
            <p v-for="(odlomak, i) in tm('gusari.kacici.odlomci')" :key="i">{{ rt(odlomak) }}</p>
          </div>
        </div>
      </section>

      <!-- Omiške strijele, Rat s papom i križarima, Kraj gusarske moći – iste strukture -->
      <section v-for="dio in ['strijele', 'rat', 'kraj']" :key="dio" :aria-labelledby="`${dio}-naslov`">
        <h2 :id="`${dio}-naslov`">{{ t(`gusari.${dio}.naslov`) }}</h2>
        <p v-for="(odlomak, i) in tm(`gusari.${dio}.odlomci`)" :key="i">{{ rt(odlomak) }}</p>
      </section>

      <!-- Gusari danas -->
      <section aria-labelledby="danas-naslov">
        <h2 id="danas-naslov">{{ t('gusari.danas.naslov') }}</h2>
        <p v-for="(odlomak, i) in tm('gusari.danas.odlomci')" :key="i">{{ rt(odlomak) }}</p>

        <p class="dalje">
          <RouterLink to="/gusarske-kule">
            {{ t('gusari.danas.poveznica') }} <span aria-hidden="true">→</span>
          </RouterLink>
        </p>

        <GalerijaSlika :slike="slikeGusari" :oznaka="t('gusari.galerija.oznaka')" />
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroSlika from '../components/HeroSlika.vue'
import GalerijaSlika from '../components/GalerijaSlika.vue'
import heroSlika from '../assets/slike/gusari/gusari-hero.webp'
import grbSlika from '../assets/slike/gusari/grb-kacici.png'

const { t, tm, rt } = useI18n()

// slike gusari-01 ... gusari-05 – prihvaća .jpg, .jpeg, .png i .webp
const datoteke = Object.entries(
  import.meta.glob('../assets/slike/gusari/gusari-[0-9]*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src)

const slikeGusari = computed(() => {
  const opisi = tm('gusari.galerija.slike')
  return datoteke.map((src, i) => ({ src, alt: opisi[i] ? rt(opisi[i]) : '' }))
})
</script>

<style scoped>
.podstranica {
  max-width: 800px;
  margin-inline: auto;
  padding: 3rem 0 4rem;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
}

h2 {
  font-size: 1.75rem;
  margin: 2.5rem 0 1rem;
}

.dalje a {
  font-weight: 700;
}

/* grb lijevo, tekst desno */
.grb-raspored {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 2rem;
  align-items: center;
}

.grb {
  width: 100%;
  height: auto;
}

/* na mobitelu grb ide iznad teksta */
@media (max-width: 575.98px) {
  .grb-raspored {
    grid-template-columns: 1fr;
  }

  .grb {
    max-width: 160px;
    margin-inline: auto;
  }
}
</style>