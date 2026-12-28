<template>
  <HeroSlika :src="heroSlika" :alt="t('pocetna.heroAlt')" />

  <section class="uvod" aria-labelledby="naslov-pocetna">
    <div class="omotac">
      <h1 id="naslov-pocetna">{{ t('naslovi.pocetna') }}</h1>
      <p class="uvod-tekst">{{ t('pocetna.uvod') }}</p>
      <button type="button" class="btn-kupi" @click="otvoriKupnju">{{ t('nav.kupiKartu') }}</button>

      <!-- Podaci o tvrđavi kao popis pojmova i vrijednosti (WCAG 1.3.1) -->
      <dl class="podaci">
        <div class="podatak">
          <dt>{{ t('pocetna.visinaOpis') }}</dt>
          <dd>{{ t('pocetna.visina') }}</dd>
        </div>
        <div class="podatak">
          <dt>{{ t('pocetna.izgradenaOpis') }}</dt>
          <dd>{{ t('pocetna.izgradena') }}</dd>
        </div>
        <div class="podatak">
          <dt>{{ t('pocetna.stazeOpis') }}</dt>
          <dd>{{ t('pocetna.staze') }}</dd>
        </div>
        <div class="podatak">
          <dt>{{ t('pocetna.ferataOpis') }}</dt>
          <dd>{{ t('pocetna.ferata') }}</dd>
        </div>
      </dl>
    </div>
  </section>
    <section class="staze" aria-labelledby="naslov-staze">
    <div class="omotac">
      <h2 id="naslov-staze">{{ t('staze.naslov') }}</h2>
      <p class="staze-uvod">{{ t('staze.uvod') }}</p>

      <div class="staze-kartice">
        <article v-for="s in ['zahtjevna', 'lagana', 'ferata']" :key="s" class="staza">
          <h3>{{ t(`staze.${s}.naslov`) }}</h3>
          <p class="oznaka">{{ t('staze.tezina') }}: {{ t(`staze.${s}.tezina`) }}</p>
          <dl class="staza-podaci">
            <div>
              <dt>{{ t('staze.polaziste') }}:</dt>
              <dd>{{ t(`staze.${s}.polaziste`) }}</dd>
            </div>
            <div>
              <dt>{{ t('staze.trajanje') }}:</dt>
              <dd>{{ t(`staze.${s}.trajanje`) }}</dd>
            </div>
          </dl>
          <p>{{ t(`staze.${s}.opis`) }}</p>
        </article>
      </div>
    </div>
  </section>
    <section class="kupnja" aria-labelledby="naslov-kupnja">
    <div class="omotac kupnja-raspored">
      <div>
        <h2 id="naslov-kupnja">{{ t('kupnja.naslov') }}</h2>
        <p>{{ t('kupnja.uvod') }}</p>
        <p class="napomena">{{ t('kupnja.napomena') }}</p>
      </div>

      <div class="cjenik">
        <h3 class="visually-hidden">{{ t('kupnja.cjenik') }}</h3>
        <dl>
          <div class="cjenik-red">
            <dt>{{ t('kupnja.odrasli') }}</dt>
            <dd>5 €</dd>
          </div>
          <div class="cjenik-red">
            <dt>{{ t('kupnja.studenti') }}</dt>
            <dd>3 €</dd>
          </div>
          <div class="cjenik-red">
            <dt>{{ t('kupnja.djeca') }}</dt>
            <dd>0 €</dd>
          </div>
        </dl>
        <button type="button" class="btn-odaberi" @click="otvoriKupnju">{{ t('kupnja.gumb') }}</button>
      </div>
    </div>
  </section>
    <section class="faq" aria-labelledby="naslov-faq">
    <div class="omotac faq-omotac">
      <h2 id="naslov-faq">{{ t('faq.naslov') }}</h2>
      <details v-for="p in ['uspon', 'radnoVrijeme', 'djeca', 'oprema']" :key="p" class="faq-stavka">
        <summary>{{ t(`faq.${p}.pitanje`) }}</summary>
        <p>{{ t(`faq.${p}.odgovor`) }}</p>
      </details>
    </div>
  </section>
      <KontaktForma />
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import HeroSlika from '../components/HeroSlika.vue'
import heroSlika from '../assets/slike/fortica-hero.png'
import KontaktForma from '../components/KontaktForma.vue'
import { otvoriKupnju } from '../kupnja.js'
const { t } = useI18n()
</script>

<style scoped>
.uvod {
  padding: 4rem 0;
  text-align: center;
}

h1 {
  font-size: 2.5rem;
  max-width: 20ch;
  margin: 0 auto 1.5rem;
}

.uvod-tekst {
  max-width: 65ch; /* ugodna duljina retka za čitanje */
  margin: 0 auto 2rem;
}

.btn-kupi {
  background-color: var(--terakota);
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 0.75rem 2rem;
  font-weight: 700;
  min-height: 48px;
}

.podaci {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin: 3rem 0 0;
}

.podatak {
  /* vrijednost (dd) prikazujemo iznad opisa (dt), kao u Figmi */
  display: flex;
  flex-direction: column-reverse;
    justify-content: center;
  background: #fff;
  border: 1px solid var(--obrub);
  border-radius: 16px;
  padding: 2rem 1rem;
}

.podatak dd {
  font-family: var(--font-naslovi);
  font-size: 1.5rem;
  margin: 0;
}

.podatak dt {
  font-weight: 400;
}
.kupnja {
  padding: 4rem 0;
}

.kupnja-raspored {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}

.kupnja h2 {
  font-size: 2rem;
  text-transform: uppercase;
}

.napomena {
  font-size: 1rem;
  font-style: italic;
}

.cjenik {
  background: var(--navy);
  color: #fff;
  border-radius: 16px;
  padding: 2rem;
}

.cjenik dl {
  margin: 0 0 1.5rem;
}

.cjenik-red {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.4);
}

.cjenik-red:last-child {
  border-bottom: none;
}

.cjenik dt {
  font-weight: 400;
}

.cjenik dd {
  margin: 0;
  font-weight: 700;
}

.btn-odaberi {
  background: #fff;
  color: var(--navy);
  border: none;
  border-radius: 999px;
  padding: 0.75rem 1.5rem;
  font-weight: 700;
  min-height: 48px;
}

.btn-odaberi:focus-visible {
  outline-color: #fff;
}
.faq {
  padding: 4rem 0;
}

.faq-omotac {
  max-width: 800px;
}

.faq h2 {
  text-align: center;
  font-size: 2rem;
  text-transform: uppercase;
  margin-bottom: 2rem;
}

.faq-stavka {
  border-bottom: 1px solid var(--navy);
}
.faq {
  padding: 4rem 0;
}

.faq-omotac {
  max-width: 800px;
}

.faq h2 {
  text-align: center;
  font-size: 2rem;
  text-transform: uppercase;
  margin-bottom: 2rem;
}

.faq-stavka {
  border-bottom: 1px solid var(--navy);
}

.faq-stavka summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  font-weight: 700;
  cursor: pointer;
  list-style: none;
  min-height: 48px;
}

.faq-stavka summary::-webkit-details-marker {
  display: none;
}

.faq-stavka summary::after {
  content: '';
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  background-color: var(--navy);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / contain no-repeat;
  transition: transform 0.2s;
}

.faq-stavka[open] summary::after {
  transform: rotate(180deg);
}

.faq-stavka p {
  padding-bottom: 1rem;
}

/* vlastita strelica koja se okreće kad je pitanje otvoreno */
.faq-stavka summary::after {
  content: '↓';
  font-size: 1.25rem;
  transition: transform 0.2s;
}

.faq-stavka[open] summary::after {
  transform: rotate(180deg);
}

.faq-stavka p {
  padding-bottom: 1rem;
}


.staze {
  padding: 4rem 0;
}

.staze h2 {
  text-align: center;
  font-size: 2rem;
  text-transform: uppercase;
}

.staze-uvod {
  text-align: center;
  margin-bottom: 2.5rem;
}

.staze-kartice {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.staza {
  background: #fff;
  border: 1px solid var(--obrub);
  border-radius: 16px;
  padding: 1.5rem;
}

.staza h3 {
  font-size: 1.25rem;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}

.oznaka {
  display: inline-block;
  background: var(--navy);
  color: #fff;
  border-radius: 999px;
  padding: 0.25rem 0.75rem;
  font-size: 0.875rem; /* 14 px */
}

.staza-podaci div {
  display: flex;
  gap: 0.5rem;
}

.staza-podaci dt {
  font-weight: 700;
}

.staza-podaci dd {
  margin: 0;
}
/* Mobitel */
@media (max-width: 991.98px) {
  .uvod {
    padding: 2rem 0;
  }

  h1 {
    font-size: 1.75rem;
  }

  .uvod-tekst {
    text-align: left;
  }

  .btn-kupi {
    width: 100%;
  }

  .podaci {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
    .staze {
    padding: 2rem 0;
  }

  .staze-kartice {
    grid-template-columns: 1fr;
  }
    .kupnja {
    padding: 2rem 0;
  }

  .kupnja-raspored {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .btn-odaberi {
    width: 100%;
  }
    .faq {
    padding: 2rem 0;
  }
}
</style>