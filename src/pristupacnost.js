import { reactive, ref, watch } from 'vue'

const KLJUC = 'fortica-pristupacnost'

// 12 opcija panela, redom kao u Figmi
export const opcije = [
  'citaj', 'kontrast', 'tamno',
  'sivo', 'poveznice', 'veciTekst',
  'razmak', 'visinaRetka', 'bezAnimacija',
  'bezSlika', 'disleksija', 'pokazivac',
]

const zadano = Object.fromEntries(opcije.map((o) => [o, false]))

// učitaj spremljene postavke s ovog uređaja (localStorage)
function ucitaj() {
  try {
    return { ...zadano, ...JSON.parse(localStorage.getItem(KLJUC)), citaj: false }
  } catch {
    return { ...zadano }
  }
}

export const postavke = reactive(ucitaj())
export const panelOtvoren = ref(false)

// svaka uključena opcija dodaje klasu na <html>, npr. pp-kontrast – ostalo radi CSS
function primijeni() {
  opcije.forEach((o) => document.documentElement.classList.toggle(`pp-${o}`, postavke[o]))

  // "Čitaj naglas" se ne sprema, da stranica ne počne sama čitati pri sljedećem otvaranju
  const { citaj, ...zaSpremiti } = postavke
  try {
    localStorage.setItem(KLJUC, JSON.stringify(zaSpremiti))
  } catch {
    // ako preglednik ne dopušta spremanje, panel i dalje radi, samo ne pamti postavke
  }
}

watch(postavke, primijeni, { deep: true, immediate: true })

export function vratiNaZadano() {
  Object.assign(postavke, zadano)
}