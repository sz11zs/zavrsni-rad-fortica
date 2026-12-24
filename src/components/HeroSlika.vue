<template>
  <div class="hero" :class="{ 'hero-mala': mala }">
    <img :src="src" :alt="alt" class="hero-img" :style="{ objectPosition: polozaj }" />
  </div>
</template>

<script setup>
defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true }, // opis slike za čitač zaslona (WCAG 1.1.1)
  mala: { type: Boolean, default: false }, // niža slika za podstranice
  polozaj: { type: String, default: 'center' }
})
</script>

<style scoped>
.hero {
  height: 560px;
  overflow: hidden;
}

.hero-mala {
  height: 400px;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* slika se izreže, a ne razvuče */
}

@media (max-width: 991.98px) {
  .hero,
  .hero-mala {
    height: 300px;
  }
}
</style>