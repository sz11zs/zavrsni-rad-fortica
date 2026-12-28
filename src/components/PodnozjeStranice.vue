<template>
  <footer class="podnozje">
    <div class="omotac">
      <div class="podnozje-gore">
        <p class="podnozje-naziv">FORTICA</p>

        <nav :aria-label="t('podnozje.oznaka')">
          <ul class="podnozje-poveznice">
            <li><RouterLink to="/">{{ t('nav.pocetna') }}</RouterLink></li>
            <li><RouterLink to="/povijest-omisa">{{ t('nav.povijest') }}</RouterLink></li>
            <li><RouterLink to="/omiski-gusari">{{ t('nav.gusari') }}</RouterLink></li>
            <li><RouterLink to="/gusarske-kule">{{ t('nav.kule') }}</RouterLink></li>
          </ul>
        </nav>
      </div>

     <p class="podnozje-dno">
        {{ t('podnozje.projekt') }} ·
        <RouterLink to="/izjava-o-pristupacnosti">{{ t('izjava.naslov') }}</RouterLink>
      </p>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style scoped>
.podnozje {
  background: var(--navy);
  color: #fff;
  padding: 3rem 0 1.5rem;
}

.podnozje-gore {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.podnozje-naziv {
  font-family: 'Marcellus', serif;
  font-size: 1.75rem;
  margin: 0;
}

.podnozje-poveznice {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
}

.podnozje-poveznice a {
  color: #fff;
  min-height: 44px;           /* WCAG 2.5.8 – veličina cilja */
  display: inline-flex;
  align-items: center;
}

.podnozje-poveznice a[aria-current='page'] {
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}

/* na tamnoj pozadini navy okvir fokusa se ne bi vidio – WCAG 2.4.7 */
.podnozje :focus-visible {
  outline-color: #fff;
}

.podnozje-dno {
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  margin: 2rem 0 0;
  padding-top: 1.5rem;
  font-size: 1rem;
}
.podnozje-dno a {
  color: #fff;
}

@media (max-width: 991.98px) {
  .podnozje-gore {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>