<template>
    <HeroSlika :src="heroSlika" :alt="t('povijest.heroAlt')" polozaj="center 80%" />

  <div class="omotac">
    <div class="podstranica">
      <h1>{{ t('naslovi.povijest') }}</h1>

      <!-- Omiš nekad -->
      <section aria-labelledby="nekad-naslov">
        <h2 id="nekad-naslov">{{ t('povijest.nekad.naslov') }}</h2>
        <p v-for="(odlomak, i) in tm('povijest.nekad.odlomci')" :key="i">{{ rt(odlomak) }}</p>

        <p class="dalje">
          <RouterLink to="/omiski-gusari">
            {{ t('povijest.nekad.poveznica') }} <span aria-hidden="true">→</span>
          </RouterLink>
        </p>

        <GalerijaSlika :slike="slikeNekad" :oznaka="t('povijest.galerijaNekad.oznaka')" />
      </section>

      <!-- Omiš danas -->
      <section aria-labelledby="danas-naslov">
        <h2 id="danas-naslov">{{ t('povijest.danas.naslov') }}</h2>
        <p v-for="(odlomak, i) in tm('povijest.danas.odlomci')" :key="i">{{ rt(odlomak) }}</p>

        <GalerijaSlika :slike="slikeDanas" :oznaka="t('povijest.galerijaDanas.oznaka')" />
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroSlika from '../components/HeroSlika.vue'
import GalerijaSlika from '../components/GalerijaSlika.vue'
import heroSlika from '../assets/slike/povijest/povijest-hero.webp'

const { t, tm, rt } = useI18n()

// uvezi sve slike povijest-01 ... povijest-14 odjednom, poredane po nazivu
const datoteke = Object.entries(
  import.meta.glob('../assets/slike/povijest/povijest-[0-9]*.jpeg', { eager: true, import: 'default' })
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src)

// svakoj slici pridruži njezin alt tekst iz hr.json ili en.json (istim redom)
const slikeNekad = computed(() =>
  datoteke.map((src, i) => ({ src, alt: rt(tm('povijest.galerijaNekad.slike')[i]) }))
)
// slike za Omiš danas – prihvaća .jpg, .jpeg, .png i .webp
const datotekeDanas = Object.entries(
  import.meta.glob('../assets/slike/danas/danas-[0-9]*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src)

const slikeDanas = computed(() => {
  const opisi = tm('povijest.galerijaDanas.slike')
  return datotekeDanas.map((src, i) => ({ src, alt: opisi[i] ? rt(opisi[i]) : '' }))
})
</script>


<style scoped>
/* uži stupac teksta – lakše se čita (oko 70 znakova u retku) */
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
</style>