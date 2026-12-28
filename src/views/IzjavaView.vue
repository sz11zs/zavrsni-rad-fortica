<template>
  <section class="izjava" aria-labelledby="naslov-izjava">
    <div class="omotac">
      <h1 id="naslov-izjava">{{ t('izjava.naslov') }}</h1>
      <p>{{ t('izjava.uvod') }}</p>

      <template v-for="d in ['uskladenost', 'nepristupacno', 'mogucnosti', 'priprema', 'povratne']" :key="d">
        <h2>{{ t(`izjava.${d}Naslov`) }}</h2>
        <p>{{ t(`izjava.${d}`) }}</p>
      </template>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style scoped>
/* razmak na vrhu jer stranica nema naslovnu sliku, a navbar je preko sadržaja */
.izjava {
  padding: 7rem 0 4rem;
}

.izjava .omotac {
  max-width: 65ch; /* ugodna duljina retka za čitanje */
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
}

h2 {
  font-size: 1.5rem;
  margin-top: 2rem;
}
</style>