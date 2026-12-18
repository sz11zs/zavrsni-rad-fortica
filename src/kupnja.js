import { ref } from 'vue'

// je li prozor za kupnju otvoren – dijele ga NavBar, HomeView i prozor
export const kupnjaOtvorena = ref(false)

// gumb koji je otvorio prozor, da mu vratimo fokus
let okidac = null

export function otvoriKupnju(event) {
  okidac = event?.currentTarget ?? document.activeElement
  kupnjaOtvorena.value = true
}

export function zatvoriKupnju() {
  kupnjaOtvorena.value = false
  okidac?.focus() // fokus se vraća na gumb koji je otvorio prozor – WCAG 2.4.3
}