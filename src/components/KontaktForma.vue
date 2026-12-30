<template>
  <section class="kontakt" aria-labelledby="naslov-kontakt">
    <div class="omotac kontakt-omotac">
      <h2 id="naslov-kontakt">{{ t('kontakt.naslov') }}</h2>
      <p>{{ t('kontakt.obavezno') }}</p>

      <!-- novalidate: koristimo vlastite, jasnije poruke umjesto zadanih poruka preglednika -->
      <form novalidate @submit.prevent="posalji">
        <div class="polje">
          <label for="ime">{{ t('kontakt.ime') }} *</label>
          <input
            id="ime"
            ref="imeRef"
            v-model="ime"
            type="text"
            autocomplete="name"
            required
            :aria-invalid="greske.ime ? 'true' : 'false'"
            :aria-describedby="greske.ime ? 'ime-greska' : null"
          />
          <p v-if="greske.ime" id="ime-greska" class="greska">{{ greske.ime }}</p>
        </div>

        <div class="polje">
          <label for="email">{{ t('kontakt.email') }} *</label>
          <input
            id="email"
            ref="emailRef"
            v-model="email"
            type="email"
            autocomplete="email"
            required
            :aria-invalid="greske.email ? 'true' : 'false'"
            :aria-describedby="greske.email ? 'email-greska' : null"
          />
          <p v-if="greske.email" id="email-greska" class="greska">{{ greske.email }}</p>
        </div>

        <div class="polje">
          <label for="poruka">{{ t('kontakt.poruka') }} *</label>
          <textarea
            id="poruka"
            ref="porukaRef"
            v-model="poruka"
            rows="6"
            required
            :aria-invalid="greske.poruka ? 'true' : 'false'"
            :aria-describedby="greske.poruka ? 'poruka-greska' : null"
          ></textarea>
          <p v-if="greske.poruka" id="poruka-greska" class="greska">{{ greske.poruka }}</p>
        </div>

        <button type="submit" class="btn-posalji">{{ t('kontakt.gumb') }}</button>

        <!-- poruka o uspjehu: čitač zaslona je pročita sam (WCAG 4.1.3) -->
        <p class="uspjeh" role="status">{{ uspjeh }}</p>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { otvoriKupnju } from '../kupnja.js'
const { t } = useI18n()

const ime = ref('')
const email = ref('')
const poruka = ref('')
const uspjeh = ref('')
const greske = reactive({ ime: '', email: '', poruka: '' })

const imeRef = ref(null)
const emailRef = ref(null)
const porukaRef = ref(null)

async function posalji() {
  uspjeh.value = ''
  greske.ime = ime.value.trim() ? '' : t('kontakt.greskaIme')
  greske.email = !email.value.trim()
    ? t('kontakt.greskaEmailPrazan')
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
      ? ''
      : t('kontakt.greskaEmailOblik')
  greske.poruka = poruka.value.trim() ? '' : t('kontakt.greskaPoruka')

  await nextTick()

  // fokus na prvo polje s greškom (WCAG 3.3.1)
  if (greske.ime) return imeRef.value.focus()
  if (greske.email) return emailRef.value.focus()
  if (greske.poruka) return porukaRef.value.focus()

  // sve je ispravno (studentski projekt – poruka se stvarno ne šalje)
  uspjeh.value = t('kontakt.uspjeh')
  ime.value = ''
  email.value = ''
  poruka.value = ''
}
</script>

<style scoped>
.kontakt {
  padding: 4rem 0;
}

.kontakt-omotac {
  max-width: 800px;
}

.kontakt h2 {
  text-align: center;
  font-size: 2rem;
  text-transform: uppercase;
}

.polje {
  margin-bottom: 1.25rem;
}

.polje label {
  display: block;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.polje input,
.polje textarea {
  width: 100%;
  border: 2px solid var(--navy); /* obrub s kontrastom većim od 3 : 1 (WCAG 1.4.11) */
  border-radius: 8px;
  padding: 0.75rem;
  min-height: 48px;
  background: #fff;
  font: inherit;
}

.polje [aria-invalid='true'] {
  border-color: var(--greska);
}

.greska {
  color: var(--greska);
  font-weight: 700;
  margin: 0.5rem 0 0;
}

.greska::before {
  content: '⚠ '; /* znak uz boju – greška se ne prenosi samo bojom (WCAG 1.4.1) */
}

.btn-posalji {
  background: var(--terakota);
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 0.75rem 2rem;
  font-weight: 700;
  min-height: 48px;
  width: 100%;
}

.uspjeh {
  margin-top: 1rem;
  font-weight: 700;
}

@media (max-width: 991.98px) {
  .kontakt {
    padding: 2rem 0;
  }
}
</style>