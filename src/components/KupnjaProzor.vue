<template>
  <dialog ref="prozor" class="prozor" aria-labelledby="kupnja-naslov" @cancel.prevent="zatvoriKupnju">
    <!-- traka s koracima i gumb za zatvaranje -->
    <div class="prozor-vrh">
      <ol class="koraci">
        <li
          v-for="(k, i) in ['karte', 'podaci', 'potvrda']"
          :key="k"
          :class="{ aktivan: korak === i + 1, gotov: korak > i + 1 }"
          :aria-current="korak === i + 1 ? 'step' : null"
        >
          <span class="krug" aria-hidden="true">{{ korak > i + 1 ? '✓' : i + 1 }}</span>
          {{ t(`kupnjaProzor.koraci.${k}`) }}
        </li>
      </ol>
      <button type="button" class="btn-zatvori" :aria-label="t('kupnjaProzor.zatvori')" @click="zatvoriKupnju">
        <span aria-hidden="true">✕</span>
      </button>
    </div>

    <!-- KORAK 1: datum i karte -->
    <div v-if="korak === 1">
      <h2 id="kupnja-naslov" ref="naslov" tabindex="-1">
        <span class="visually-hidden">{{ t('kupnjaProzor.korak', { broj: 1 }) }}: </span>
        {{ t('kupnjaProzor.naslov1') }}
      </h2>

      <div class="polje">
        <label for="kp-datum">{{ t('kupnjaProzor.datum') }} <span aria-hidden="true">*</span></label>
        <input
          id="kp-datum"
          v-model="datum"
          type="date"
          :min="danas"
          required
          :aria-invalid="greske.datum ? 'true' : 'false'"
          :aria-describedby="greske.datum ? 'kp-greska-datum' : null"
        />
        <p v-if="greske.datum" id="kp-greska-datum" class="greska">{{ t('kupnjaProzor.greskaDatum') }}</p>
      </div>

      <ul class="vrste">
        <li v-for="v in vrste" :key="v.kljuc" class="vrsta">
          <div>
            <p :id="`kp-${v.kljuc}`" class="vrsta-naziv">{{ t(`kupnjaProzor.${v.kljuc}`) }}</p>
            <p class="vrsta-cijena">{{ v.cijena ? v.cijena + ' €' : t('kupnjaProzor.besplatno') }}</p>
          </div>
          <div
            class="brojac"
            role="group"
            :aria-labelledby="`kp-${v.kljuc}`"
            :aria-describedby="greske.karte ? 'kp-greska-karte' : null"
          >
            <button
              type="button"
              :aria-label="t('kupnjaProzor.smanji', { vrsta: t(`kupnjaProzor.${v.kljuc}`) })"
              @click="promijeni(v.kljuc, -1)"
            >
              <span aria-hidden="true">−</span>
            </button>
            <span class="broj" aria-live="polite">{{ broj[v.kljuc] }}</span>
            <button
              type="button"
              :aria-label="t('kupnjaProzor.povecaj', { vrsta: t(`kupnjaProzor.${v.kljuc}`) })"
              @click="promijeni(v.kljuc, 1)"
            >
              <span aria-hidden="true">+</span>
            </button>
          </div>
        </li>
      </ul>
      <p v-if="greske.karte" id="kp-greska-karte" class="greska">{{ t('kupnjaProzor.greskaKarte') }}</p>

      <p class="ukupno">
        <span>{{ t('kupnjaProzor.ukupno') }}:</span>
        <span>{{ ukupno }} €</span>
      </p>

      <div class="gumbi">
        <button type="button" class="btn-sporedni" @click="zatvoriKupnju">{{ t('kupnjaProzor.odustani') }}</button>
        <button type="button" class="btn-glavni" @click="korak1Dalje">{{ t('kupnjaProzor.dalje') }}</button>
      </div>
    </div>

    <!-- KORAK 2: podaci i plaćanje -->
    <div v-else-if="korak === 2">
      <h2 id="kupnja-naslov" ref="naslov" tabindex="-1">
        <span class="visually-hidden">{{ t('kupnjaProzor.korak', { broj: 2 }) }}: </span>
        {{ t('kupnjaProzor.naslov2') }}
      </h2>

      <dl class="sazetak">
        <div><dt>{{ t('kupnjaProzor.datum') }}</dt><dd>{{ datumTekst }}</dd></div>
        <div><dt>{{ t('kupnjaProzor.karte') }}</dt><dd>{{ karteTekst }}</dd></div>
        <div><dt>{{ t('kupnjaProzor.ukupno') }}</dt><dd>{{ ukupno }} €</dd></div>
      </dl>

      <div class="red-dva">
        <div class="polje">
          <label for="kp-ime">{{ t('kupnjaProzor.ime') }} <span aria-hidden="true">*</span></label>
          <input
            id="kp-ime"
            v-model="podaci.ime"
            type="text"
            autocomplete="name"
            placeholder="Ana Horvat"
            required
            :aria-invalid="greske.ime ? 'true' : 'false'"
            :aria-describedby="greske.ime ? 'kp-greska-ime' : null"
          />
          <p v-if="greske.ime" id="kp-greska-ime" class="greska">{{ t('kupnjaProzor.greskaIme') }}</p>
        </div>

        <div class="polje">
          <label for="kp-email">{{ t('kupnjaProzor.email') }} <span aria-hidden="true">*</span></label>
          <input
            id="kp-email"
            v-model="podaci.email"
            type="email"
            autocomplete="email"
            placeholder="ana@primjer.hr"
            required
            :aria-invalid="greske.email ? 'true' : 'false'"
            :aria-describedby="greske.email ? 'kp-greska-email' : null"
          />
          <p v-if="greske.email" id="kp-greska-email" class="greska">{{ t('kupnjaProzor.greskaEmail') }}</p>
        </div>
      </div>

      <p class="info">
        <span aria-hidden="true">ⓘ </span>
        <strong>{{ t('kupnjaProzor.simulacija') }}</strong>
        {{ t('kupnjaProzor.simulacijaOpis') }}
      </p>

      <div class="polje">
        <label for="kp-kartica">{{ t('kupnjaProzor.brojKartice') }} <span aria-hidden="true">*</span></label>
        <input
          id="kp-kartica"
          v-model="podaci.kartica"
          type="text"
          inputmode="numeric"
          autocomplete="off"
          maxlength="19"
          placeholder="1234 5678 9012 3456"
          required
          :aria-invalid="greske.kartica ? 'true' : 'false'"
          :aria-describedby="greske.kartica ? 'kp-greska-kartica' : null"
        />
        <p v-if="greske.kartica" id="kp-greska-kartica" class="greska">{{ t('kupnjaProzor.greskaKartica') }}</p>
      </div>

      <div class="red-dva">
        <div class="polje">
          <label for="kp-vrijedi">{{ t('kupnjaProzor.vrijediDo') }} <span aria-hidden="true">*</span></label>
          <input
            id="kp-vrijedi"
            :value="podaci.vrijedi"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            maxlength="5"
            placeholder="12/28"
            required
            :aria-invalid="greske.vrijedi ? 'true' : 'false'"
            :aria-describedby="greske.vrijedi ? 'kp-greska-vrijedi' : null"
            @input="formatirajVrijedi"
          />
          <p v-if="greske.vrijedi" id="kp-greska-vrijedi" class="greska">{{ t('kupnjaProzor.greskaVrijedi') }}</p>
        </div>

        <div class="polje">
          <label for="kp-cvc">{{ t('kupnjaProzor.cvc') }} <span aria-hidden="true">*</span></label>
          <input
            id="kp-cvc"
            v-model="podaci.cvc"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            maxlength="3"
            placeholder="123"
            required
            :aria-invalid="greske.cvc ? 'true' : 'false'"
            :aria-describedby="greske.cvc ? 'kp-greska-cvc' : null"
          />
          <p v-if="greske.cvc" id="kp-greska-cvc" class="greska">{{ t('kupnjaProzor.greskaCvc') }}</p>
        </div>
      </div>

      <div class="gumbi">
        <button type="button" class="btn-sporedni" @click="natrag">{{ t('kupnjaProzor.natrag') }}</button>
        <button type="button" class="btn-glavni" @click="korak2Plati">
          {{ t('kupnjaProzor.plati', { iznos: ukupno }) }}
        </button>
      </div>
    </div>

    <!-- KORAK 3: potvrda -->
    <div v-else class="potvrda">
      <div class="kvacica" aria-hidden="true">✓</div>
      <h2 id="kupnja-naslov" ref="naslov" tabindex="-1">
        <span class="visually-hidden">{{ t('kupnjaProzor.korak', { broj: 3 }) }}: </span>
        {{ t('kupnjaProzor.naslov3') }}
      </h2>
      <p>{{ t('kupnjaProzor.poslano', { email: podaci.email }) }}</p>

      <dl class="sazetak">
        <div><dt>{{ t('kupnjaProzor.datum') }}</dt><dd>{{ datumTekst }}</dd></div>
        <div><dt>{{ t('kupnjaProzor.karte') }}</dt><dd>{{ karteTekst }}</dd></div>
        <div><dt>{{ t('kupnjaProzor.ukupno') }}</dt><dd>{{ ukupno }} €</dd></div>
      </dl>

      <p class="napomena-mala">{{ t('kupnjaProzor.napomena') }}</p>

      <button type="button" class="btn-glavni" @click="naPocetnu">{{ t('kupnjaProzor.naPocetnu') }}</button>
    </div>
  </dialog>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { kupnjaOtvorena, zatvoriKupnju } from '../kupnja.js'

const { t } = useI18n()
const router = useRouter()

const prozor = ref(null)
const naslov = ref(null)
const korak = ref(1)

const vrste = [
  { kljuc: 'odrasli', cijena: 5 },
  { kljuc: 'studenti', cijena: 3 },
  { kljuc: 'djeca', cijena: 0 },
]

const datum = ref('')
const broj = reactive({ odrasli: 0, studenti: 0, djeca: 0 })
const podaci = reactive({ ime: '', email: '', kartica: '', vrijedi: '', cvc: '' })
const greske = reactive({
  datum: false, karte: false,
  ime: false, email: false, kartica: false, vrijedi: false, cvc: false,
})

// današnji datum u obliku GGGG-MM-DD – ne može se odabrati datum u prošlosti
const danas = new Date().toLocaleDateString('sv-SE')

const ukupnoKarata = computed(() => broj.odrasli + broj.studenti + broj.djeca)
const ukupno = computed(() => vrste.reduce((zbroj, v) => zbroj + v.cijena * broj[v.kljuc], 0))

// npr. "subota, 18. srpnja 2026."
const datumTekst = computed(() =>
  datum.value
    ? new Date(datum.value + 'T00:00').toLocaleDateString('hr-HR', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      })
    : ''
)

// npr. "2 × odrasli, 1 × student"
const karteTekst = computed(() =>
  vrste
    .filter((v) => broj[v.kljuc] > 0)
    .map((v) => `${broj[v.kljuc]} × ${t(`kupnjaProzor.kratko.${v.kljuc}`)}`)
    .join(', ')
)

function promijeni(kljuc, za) {
  broj[kljuc] = Math.min(20, Math.max(0, broj[kljuc] + za))
  if (ukupnoKarata.value > 0) greske.karte = false
}

// nakon promjene koraka fokus ide na naslov, pa čitač ekrana pročita "Korak X od 3: ..."
async function fokusNaNaslov() {
  await nextTick()
  naslov.value?.focus()
}

function fokusNaPolje(id) {
  prozor.value.querySelector(id).focus()
}

function korak1Dalje() {
  greske.datum = !datum.value
  greske.karte = ukupnoKarata.value === 0

  if (greske.datum) return fokusNaPolje('#kp-datum')
  if (greske.karte) return fokusNaPolje('.brojac button:last-of-type')

  korak.value = 2
  fokusNaNaslov()
}

function korak2Plati() {
  greske.ime = !podaci.ime.trim()
  greske.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(podaci.email.trim())
  greske.kartica = !/^\d{16}$/.test(podaci.kartica.replace(/\s/g, ''))
  greske.vrijedi = !/^(0[1-9]|1[0-2])\/\d{2}$/.test(podaci.vrijedi.trim())
  greske.cvc = !/^\d{3}$/.test(podaci.cvc.trim())

  // fokus na prvo neispravno polje – WCAG 3.3.1
  const prvo = ['ime', 'email', 'kartica', 'vrijedi', 'cvc'].find((polje) => greske[polje])
  if (prvo) return fokusNaPolje(`#kp-${prvo}`)

  korak.value = 3
  fokusNaNaslov()
}
// korisnik upisuje samo brojeve, kosa crta dodaje se sama: 1228 → 12/28
function formatirajVrijedi(event) {
  const znamenke = event.target.value.replace(/\D/g, '').slice(0, 4)
  const oblik = znamenke.length > 2 ? `${znamenke.slice(0, 2)}/${znamenke.slice(2)}` : znamenke
  podaci.vrijedi = oblik
  event.target.value = oblik
}
function natrag() {
  korak.value = 1
  fokusNaNaslov()
}

function naPocetnu() {
  zatvoriKupnju()
  router.push('/')
}

// otvaranje i zatvaranje prozora
watch(kupnjaOtvorena, (otvoren) => {
  if (otvoren) {
    korak.value = 1
    datum.value = ''
    Object.assign(broj, { odrasli: 0, studenti: 0, djeca: 0 })
    Object.assign(podaci, { ime: '', email: '', kartica: '', vrijedi: '', cvc: '' })
    Object.keys(greske).forEach((k) => (greske[k] = false))
    prozor.value.showModal()
    fokusNaNaslov()
  } else {
    prozor.value.close()
  }
})
</script>

<style scoped>
.prozor {
  border: none;
  border-radius: 12px;
  padding: 2rem;
  width: calc(100% - 2rem);
  max-width: 560px;
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  background: #fff;
  color: var(--navy);
}

.prozor::backdrop {
  background: rgba(15, 42, 61, 0.6);
}

.prozor-vrh {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.koraci {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  font-size: 0.875rem;
}

.koraci li {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.krug {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  border: 1px solid var(--navy);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
}

.aktivan {
  font-weight: 700;
}

.aktivan .krug {
  background: var(--terakota);
  border-color: var(--terakota);
  color: #fff;
}

.gotov .krug {
  background: var(--navy);
  color: #fff;
}

.btn-zatvori {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: none;
  border-radius: 50%;
  background: none;
  color: var(--navy);
  font-size: 1.25rem;
}

.prozor h2 {
  font-size: 1.75rem;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
}

.prozor h2:focus {
  outline: none;
}

/* polja */
.polje {
  margin-bottom: 1.25rem;
}

.polje label {
  display: block;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.polje input {
  width: 100%;
  border: 2px solid var(--navy);
  border-radius: 8px;
  padding: 0.6rem 0.75rem;
  min-height: 48px;
  font: inherit;
  color: var(--navy);
  background: #fff;
}
.polje input::placeholder {
  color: #5f6b75; /* kontrast 5.4:1 na bijeloj – WCAG 1.4.3 */
  opacity: 1;     /* Firefox inače dodatno posvijetli placeholder */
}

#kp-datum {
  width: auto;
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
  content: '⚠ '; /* WCAG 1.4.1 – greška se ne prenosi samo bojom */
}

.red-dva {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 1rem;
}

/* korak 1 – vrste karata */
.vrste {
  list-style: none;
  padding: 0;
  margin: 0;
}

.vrsta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid #ddd6c8;
}

.vrsta-naziv {
  font-weight: 700;
  margin: 0;
}

.vrsta-cijena {
  margin: 0;
  font-size: 1rem;
}

.brojac {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brojac button {
  width: 44px; /* WCAG 2.5.8 */
  height: 44px;
  border-radius: 50%;
  border: 2px solid var(--navy);
  background: #fff;
  color: var(--navy);
  font-size: 1.25rem;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.broj {
  min-width: 1.5rem;
  text-align: center;
  font-weight: 700;
}

.ukupno {
  display: flex;
  justify-content: space-between;
  font-weight: 700;
  margin: 1.5rem 0;
}

/* korak 2 i 3 – sažetak narudžbe */
.sazetak {
  background: var(--krem);
  border-radius: 8px;
  padding: 0.75rem 1.25rem;
  margin: 0 0 1.5rem;
  text-align: left;
}

.sazetak div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0;
}

.sazetak dt {
  font-weight: 700;
}

.sazetak dd {
  margin: 0;
  text-align: right;
}

.info {
  background: #eaf0f4;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  margin-bottom: 1.25rem;
}

/* korak 3 – potvrda */
.potvrda {
  text-align: center;
}

.kvacica {
  width: 64px;
  height: 64px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: #e3efe6;
  color: #2e6b3f;
  font-size: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.napomena-mala {
  font-size: 1rem;
  text-align: left;
}

/* gumbi */
.gumbi {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.btn-glavni,
.btn-sporedni {
  border-radius: 999px;
  padding: 0.75rem 2rem;
  font-weight: 700;
  min-height: 48px;
}

.btn-glavni {
  background: var(--terakota);
  color: #fff;
  border: none;
}

.btn-sporedni {
  background: #fff;
  color: var(--navy);
  border: 2px solid var(--navy);
}

@media (max-width: 575.98px) {
  .prozor {
    padding: 1.25rem;
  }

  .red-dva {
    grid-template-columns: 1fr;
  }
}
</style>