<script setup>
import { experience } from '@/data/experience'
</script>

<template>
  <section class="experience" aria-labelledby="experience-title">
    <div class="experience-layout">
      <div class="experience-intro">
        <p class="eyebrow">Experience</p>
        <h1 id="experience-title">Experience<br />in <span>Practice</span></h1>
        <div class="accent-rule" aria-hidden="true"></div>
        <p class="introduction">
          6 years of experience building data and web solutions that turn real needs into reliable,
          scalable software.
        </p>
      </div>

      <ol class="timeline" aria-label="Professional experience">
        <li v-for="job in experience" :key="job.company" class="timeline-entry">
          <span class="timeline-marker" aria-hidden="true"></span>
          <p class="period">{{ job.period }}</p>
          <article class="experience-card">
            <div class="job-details">
              <h2>{{ job.company }} — {{ job.role }}</h2>
              <h3>Selected contributions:</h3>
              <ul class="contributions">
                <li v-for="contribution in job.contributions" :key="contribution">
                  {{ contribution }}
                </li>
              </ul>
            </div>
            <ul class="technologies" :aria-label="`${job.company} technologies`">
              <li v-for="technology in job.technologies" :key="technology">{{ technology }}</li>
            </ul>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.experience {
  width: 100%;
  padding: 50px 5% 68px;
  background: radial-gradient(ellipse at 75% 40%, #151515 0%, #0b0b0b 70%);
  color: #f5f5f5;
}

.experience-layout {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.experience-intro {
  padding-top: 0;
}

.eyebrow {
  margin-bottom: 8px;
  color: #fb923c;
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.025em;
  text-transform: uppercase;
}

h1 {
  font-size: 48px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.025em;
}

h1 span,
h3 {
  color: #ff8000;
}

.accent-rule {
  width: 64px;
  height: 3px;
  margin: 24px 0;
  background: #ff8000;
}

.introduction {
  max-width: 380px;
  font-size: 16px;
  color: #d1d5db;
  line-height: 1.625;
}

.timeline-entry {
  position: relative;
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 16px;
  padding: 0 0 20px 24px;
}

.timeline-entry:not(:last-child)::before {
  position: absolute;
  top: 28px;
  bottom: -28px;
  left: 0;
  width: 2px;
  background: #ff8000;
  content: '';
}

.timeline-entry:last-child {
  padding-bottom: 0;
}

.timeline-marker {
  position: absolute;
  top: 20px;
  left: -7px;
  width: 16px;
  height: 16px;
  border: 4px solid #ff8000;
  border-radius: 50%;
  background: #0b0b0b;
}

.period {
  padding-top: 16px;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
}

.experience-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 16px;
  padding: 20px;
  border: 1px solid #343434;
  border-radius: 12px;
  background: linear-gradient(125deg, #181818, #101010);
  box-shadow: inset 0 1px 0 #ffffff05;
}

h2 {
  margin-bottom: 10px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

h3 {
  font-size: 16px;
  font-weight: 700;
}

.contributions {
  padding-left: 20px;
  list-style: disc;
  font-size: 16px;
  color: #d1d5db;
  line-height: 1.625;
}

.contributions li::marker {
  color: #ff8000;
  font-size: 1em;
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  justify-content: flex-start;
  gap: 8px;
}

.technologies li {
  padding: 3px 10px;
  border: 1px solid #b85c00;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
}

@media (max-width: 1050px) {
  .experience-layout {
    grid-template-columns: 230px minmax(0, 1fr);
    gap: 32px;
  }

  .timeline-entry {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .period {
    min-height: 36px;
  }

  .period:empty {
    display: none;
  }

  .experience-card {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .technologies {
    justify-content: flex-start;
    min-height: auto;
    padding: 0;
  }
}

@media (max-width: 760px) {
  .experience {
    padding: 30px 20px 45px;
  }

  .experience-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }

  .experience-intro {
    padding-top: 0;
  }

  h1 {
    font-size: 30px;
  }

  .introduction {
    max-width: 500px;
  }

  .timeline {
    margin-left: 7px;
  }

  .timeline-entry {
    padding-left: 26px;
  }

  .experience-card {
    padding: 20px;
    border-radius: 12px;
  }

  .technologies {
    gap: 10px;
  }

  .technologies li {
    font-size: 12px;
    padding: 3px 10px;
  }
}
</style>
