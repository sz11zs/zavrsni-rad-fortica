<template>
    <HeroSlika :src="heroSlika" :alt="t('kule.heroAlt')" polozaj="center 85%" />

  <div class="omotac">
    <div class="podstranica">
      <h1>{{ t('naslovi.kule') }}</h1>
      <p>{{ t('kule.uvod') }}</p>

      <!-- Mirabela i Fortica – iste strukture -->
      <section v-for="kula in kule" :key="kula.kljuc" :aria-labelledby="`${kula.kljuc}-naslov`">
        <h2 :id="`${kula.kljuc}-naslov`">{{ t(`kule.${kula.kljuc}.naslov`) }}</h2>
        <p v-for="(odlomak, i) in tm(`kule.${kula.kljuc}.odlomci`)" :key="i">{{ rt(odlomak) }}</p>

        <GalerijaSlika :slike="kula.slike.value" :oznaka="t(`kule.${kula.kljuc}.galerija.oznaka`)" />
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroSlika from '../components/HeroSlika.vue'
import GalerijaSlika from '../components/GalerijaSlika.vue'
import heroSlika from '../assets/slike/kule/kule-hero.webp'

const { t, tm, rt } = useI18n()

// složi uvezene slike po nazivu i pridruži im opise iz hr.json
function slozi(uvezeno, kljucOpisa) {
  const datoteke = Object.entries(uvezeno)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, src]) => src)

  return computed(() => {
    const opisi = tm(kljucOpisa)
    return datoteke.map((src, i) => ({ src, alt: opisi[i] ? rt(opisi[i]) : '' }))
  })
}

const kule = [
  {
    kljuc: 'mirabela',
    slike: slozi(
      import.meta.glob('../assets/slike/kule/mirabela-[0-9]*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }),
      'kule.mirabela.galerija.slike'
    ),
  },
  {
    kljuc: 'fortica',
    slike: slozi(
      import.meta.glob('../assets/slike/kule/fortica-[0-9]*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }),
      'kule.fortica.galerija.slike'
    ),
  },
]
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
</style>