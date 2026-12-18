<template>
  <!-- gumb uz lijevi rub ekrana -->
  <button
    ref="gumbPanel"
    type="button"
    class="pp-okidac"
    :class="{ pomaknut: panelOtvoren }"
    :aria-label="t('pristupacnost.otvori')"
    aria-keyshortcuts="Alt+A"
    :aria-expanded="panelOtvoren ? 'true' : 'false'"
    aria-controls="panel-pristupacnosti"
    @click="prebaci"
  >
    <PersonStanding :size="32" aria-hidden="true" />
  </button>

  <!-- panel -->
  <section
    v-show="panelOtvoren"
    id="panel-pristupacnosti"
    class="pp-panel"
    aria-labelledby="pp-naslov"
    @keydown.esc="zatvori"
  >
    <div class="pp-zaglavlje">
      <h2 id="pp-naslov" ref="naslov" tabindex="-1">
        {{ t('pristupacnost.naslov') }}
        <span class="pp-precac">{{ t('pristupacnost.precac') }}</span>
      </h2>
      <button type="button" class="pp-zatvori" :aria-label="t('pristupacnost.zatvori')" @click="zatvori">
        <X :size="24" aria-hidden="true" />
      </button>
    </div>

    <div class="pp-tijelo">
      <ul class="pp-opcije">
        <li v-for="o in opcije" :key="o">
          <button
            type="button"
            class="pp-opcija"
            :aria-pressed="postavke[o] ? 'true' : 'false'"
            @click="postavke[o] = !postavke[o]"
          >
            <component :is="ikone[o]" :size="24" aria-hidden="true" />
            <span>{{ t(`pristupacnost.opcije.${o}`) }}</span>
          </button>
        </li>
      </ul>

      <button type="button" class="pp-vrati" @click="vrati">
        <RotateCcw :size="20" aria-hidden="true" />
        {{ t('pristupacnost.vrati') }}
      </button>

      <!-- poruka samo za čitač ekrana – WCAG 4.1.3 -->
      <p class="visually-hidden" role="status">{{ poruka }}</p>
    </div>

    <p class="pp-napomena">{{ t('pristupacnost.napomena') }}</p>
  </section>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  PersonStanding, X, RotateCcw,
  Volume2, Contrast, Moon, Droplet, Link, Type,
  MoveHorizontal, MoveVertical, CirclePause, ImageOff, BookOpen, MousePointer2,
} from 'lucide-vue-next'
import { opcije, postavke, panelOtvoren, vratiNaZadano } from '../pristupacnost.js'

const { t } = useI18n()

const gumbPanel = ref(null)
const naslov = ref(null)
const poruka = ref('')

const ikone = {
  citaj: Volume2, kontrast: Contrast, tamno: Moon,
  sivo: Droplet, poveznice: Link, veciTekst: Type,
  razmak: MoveHorizontal, visinaRetka: MoveVertical, bezAnimacija: CirclePause,
  bezSlika: ImageOff, disleksija: BookOpen, pokazivac: MousePointer2,
}

async function otvori() {
  panelOtvoren.value = true
  await nextTick()
  naslov.value.focus()
}

// pri zatvaranju fokus se vraća na gumb – WCAG 2.4.3
function zatvori() {
  panelOtvoren.value = false
  gumbPanel.value.focus()
}

function prebaci() {
  panelOtvoren.value ? zatvori() : otvori()
}

function vrati() {
  vratiNaZadano()
  poruka.value = ''
  setTimeout(() => (poruka.value = t('pristupacnost.vraceno')), 100)
}

// prečac Alt + A otvara i zatvara panel s bilo kojeg mjesta na stranici
function precac(e) {
  if (e.altKey && !e.ctrlKey && e.code === 'KeyA') {
    e.preventDefault()
    prebaci()
  }
}

onMounted(() => window.addEventListener('keydown', precac))
onBeforeUnmount(() => window.removeEventListener('keydown', precac))

// Čitaj naglas – preglednik čita sadržaj stranice (<main>) ugrađenim glasom
watch(
  () => postavke.citaj,
  (ukljuceno) => {
    if (!('speechSynthesis' in window)) return
    speechSynthesis.cancel()
    if (!ukljuceno) return

    const govor = new SpeechSynthesisUtterance(document.getElementById('sadrzaj').innerText)
    govor.lang = document.documentElement.lang === 'en' ? 'en-GB' : 'hr-HR'
    govor.onend = () => (postavke.citaj = false)
    speechSynthesis.speak(govor)
  }
)
</script>

<style scoped>
.pp-okidac {
  position: fixed;
  left: 0;
  top: calc(560px + 1.5rem); /* odmah ispod naslovne slike (visina 560px) */
  z-index: 50;
  width: 48px;
  height: 48px;
  background: var(--navy);
  color: #fff;
  border: none;
  border-radius: 0 8px 8px 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pp-okidac.pomaknut {
  left: 320px;
}

.pp-okidac:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 0;
  box-shadow: 0 0 0 6px var(--navy);
}

.pp-panel {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 320px;
  z-index: 60;
  display: flex;
  flex-direction: column;
  background: var(--krem);
  color: var(--navy);
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.2);
}

.pp-zaglavlje {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0.75rem 0.75rem 1.25rem;
  background: var(--navy);
  color: #fff;
}

.pp-zaglavlje h2 {
  font-family: var(--bs-body-font-family);
  font-size: 1rem;
  font-weight: 700;
  margin: 0;
}

.pp-zaglavlje h2:focus {
  outline: none;
}

.pp-zatvori {
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: none;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pp-zatvori:focus-visible {
  outline-color: #fff;
}

.pp-tijelo {
  flex: 1;
  overflow-y: auto;
  padding: 1.25rem;
}

.pp-opcije {
  list-style: none;
  margin: 0 0 1.25rem;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.pp-opcija {
  position: relative;
  width: 100%;
  min-height: 88px;
  padding: 0.5rem 0.25rem;
  background: #fff;
  color: var(--navy);
  border: 1px solid #ddd6c8;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.2;
}

/* uključena opcija: tamna pozadina + kvačica, ne samo boja – WCAG 1.4.1 */
.pp-opcija[aria-pressed='true'] {
  background: var(--navy);
  border-color: var(--navy);
  color: #fff;
}

.pp-opcija[aria-pressed='true']::after {
  content: '✓';
  position: absolute;
  top: 4px;
  right: 8px;
}

.pp-vrati {
  width: 100%;
  min-height: 48px;
  border: none;
  border-radius: 8px;
  background: var(--navy);
  color: #fff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.pp-napomena {
  margin: 0;
  padding: 1rem 1.25rem;
  background: #fff;
  border-top: 1px solid #ddd6c8;
  font-size: 0.875rem;
}
.pp-zaglavlje h2 {
  color: #fff;
  font-family: var(--bs-body-font-family);
  font-size: 1rem;
  font-weight: 700;
  margin: 0;
}

@media (max-width: 575.98px) {
  .pp-panel {
    width: 100%;
  }

  .pp-precac {
    display: none;
  }
    .pp-okidac {
    top: calc(300px + 1rem); /* na mobitelu je slika visoka 300px */
  }
}
</style>