<template>
  <section class="galerija" :aria-label="oznaka">
    <!-- velika slika sa strelicama -->
    <div class="galerija-glavna">
      <img :src="slike[trenutna].src" :alt="slike[trenutna].alt" />

      <button type="button" class="strelica lijevo" :aria-label="t('galerija.prethodna')" @click="pomakni(-1)">
        <ArrowLeft :size="24" :stroke-width="3" aria-hidden="true" />
      </button>
      <button type="button" class="strelica desno" :aria-label="t('galerija.sljedeca')" @click="pomakni(1)">
        <ArrowRight :size="24" :stroke-width="3" aria-hidden="true" />
      </button>
    </div>

    <!-- brojač – vidljiv svima, a čitač ekrana pri svakoj promjeni pročita broj i opis slike (WCAG 4.1.3) -->
        <p class="brojac" aria-live="polite">
      {{ t('galerija.slikaOd', { broj: trenutna + 1, ukupno: slike.length }) }}<span class="visually-hidden">: {{ slike[trenutna].alt }}</span>
    </p>

    <!-- sličice -->
    <ul ref="traka" class="slicice">
      <li v-for="(slika, i) in slike" :key="slika.src">
        <button
          type="button"
          :aria-label="t('galerija.prikazi', { broj: i + 1 })"
          :aria-current="i === trenutna ? 'true' : null"
          @click="odaberi(i)"
        >
          <img :src="slika.src" alt="" />
        </button>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

const props = defineProps({
  slike: { type: Array, required: true }, // [{ src, alt }]
  oznaka: { type: String, required: true },
})

const { t } = useI18n()
const trenutna = ref(0)
const traka = ref(null)

async function odaberi(i) {
  trenutna.value = i
  // odabrana sličica se pomakne u vidljivi dio trake
  await nextTick()
  traka.value.children[i].scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

// nakon zadnje slike kreće ispočetka, i obrnuto
function pomakni(za) {
  const ukupno = props.slike.length
  odaberi((trenutna.value + za + ukupno) % ukupno)
}
</script>

<style scoped>
.galerija {
  margin: 2rem 0 3rem;
}

.galerija-glavna {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 8px;
  overflow: hidden;
}

/* contain – stare razglednice imaju različite omjere, pa se prikazuju cijele, bez rezanja */
.galerija-glavna img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.strelica {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px; /* WCAG 2.5.8 */
  height: 48px;
  border-radius: 50%;
  border: 2px solid #fff; /* bijeli rub – strelica se vidi i na tamnim slikama */
  background: var(--navy);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* dvostruki prsten fokusa – vidi se na svijetloj i tamnoj slici */
.strelica:focus-visible {
  outline: 3px solid var(--navy);
  outline-offset: 0;
  box-shadow: 0 0 0 6px #fff;
}

.strelica.lijevo {
  left: 1rem;
}

.strelica.desno {
  right: 1rem;
}

.brojac {
  margin: 0.75rem 0;
  font-size: 1rem;
  text-align: center;
}

.slicice {
  list-style: none;
  margin: 0;
  padding: 4px;
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
}

.slicice button {
  display: block;
  padding: 0;
  border: 3px solid transparent;
  border-radius: 6px;
  background: none;
  overflow: hidden;
}

/* odabrana sličica ima okvir – razlika je u obliku, ne samo u boji (WCAG 1.4.1) */
.slicice button[aria-current='true'] {
  border-color: var(--navy);
}

.slicice img {
  display: block;
  width: 120px;
  height: 80px;
  object-fit: cover;
}

@media (max-width: 575.98px) {
    .strelica {
    width: 36px;
    height: 36px;
  }

  .strelica svg {
    width: 18px;
    height: 18px;
  }
  .strelica.lijevo {
    left: 0.5rem;
  }

  .strelica.desno {
    right: 0.5rem;
  }

  .slicice img {
    width: 88px;
    height: 60px;
  }
}
</style>
