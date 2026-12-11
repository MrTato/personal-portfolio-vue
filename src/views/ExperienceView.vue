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
  padding: 76px 3.2% 86px;
  background: radial-gradient(ellipse at 75% 40%, #151515 0%, #0b0b0b 70%);
  color: #f5f5f5;
}

.experience-layout {
  display: grid;
  grid-template-columns: minmax(270px, 0.33fr) minmax(0, 1fr);
  gap: 36px;
  max-width: 1600px;
  margin: 0 auto;
}

.experience-intro {
  padding-top: 16px;
}

.eyebrow {
  margin-bottom: 18px;
  color: #c9c9c9;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.32em;
  text-transform: uppercase;
}

h1 {
  font-size: clamp(42px, 4.2vw, 72px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.045em;
}

h1 span,
h3 {
  color: #ff8000;
}

.accent-rule {
  width: 112px;
  height: 5px;
  margin: 34px 0 30px;
  background: #ff8000;
}

.introduction {
  max-width: 380px;
  font-size: clamp(20px, 1.8vw, 28px);
  line-height: 1.4;
}

.timeline-entry {
  position: relative;
  display: grid;
  grid-template-columns: 142px minmax(0, 1fr);
  gap: 20px;
  padding: 0 0 26px 36px;
}

.timeline-entry:not(:last-child)::before {
  position: absolute;
  top: 42px;
  bottom: -42px;
  left: 0;
  width: 3px;
  background: #ff8000;
  content: '';
}

.timeline-entry:last-child {
  padding-bottom: 0;
}

.timeline-marker {
  position: absolute;
  top: 30px;
  left: -11px;
  width: 26px;
  height: 26px;
  border: 6px solid #ff8000;
  border-radius: 50%;
  background: #0b0b0b;
}

.period {
  padding-top: 26px;
  font-size: 22px;
  font-weight: 600;
  white-space: nowrap;
}

.experience-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(200px, 0.44fr);
  align-items: center;
  gap: 24px;
  min-height: 184px;
  padding: 20px 24px 26px;
  border: 1px solid #555;
  border-radius: 22px;
  background: linear-gradient(125deg, #242424, #1b1b1b);
  box-shadow: inset 0 1px 0 #ffffff05;
}

h2 {
  margin-bottom: 10px;
  font-size: clamp(22px, 1.8vw, 30px);
  font-weight: 750;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

h3 {
  font-size: clamp(19px, 1.5vw, 24px);
  font-weight: 700;
}

.contributions {
  padding-left: 34px;
  list-style: disc;
  font-size: clamp(18px, 1.5vw, 24px);
  line-height: 1.3;
}

.contributions li::marker {
  color: #ff8000;
  font-size: 1.2em;
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  justify-content: center;
  gap: 16px 12px;
  min-height: 116px;
  padding-left: 24px;
  border-left: 1px solid #999;
}

.technologies li {
  padding: 3px 16px;
  border: 2px solid #ff8000;
  border-radius: 999px;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.25;
}

@media (max-width: 1250px) {
  .experience-layout {
    grid-template-columns: 260px minmax(0, 1fr);
    gap: 28px;
  }

  .timeline-entry {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .period {
    min-height: 46px;
  }

  .period:empty {
    display: none;
  }

  .experience-card {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  .technologies {
    justify-content: flex-start;
    min-height: auto;
    padding: 18px 0 0;
    border-top: 1px solid #666;
    border-left: 0;
  }
}

@media (max-width: 760px) {
  .experience {
    padding: 36px 24px 54px;
  }

  .experience-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }

  .experience-intro {
    padding-top: 0;
  }

  h1 {
    font-size: clamp(42px, 9vw, 64px);
  }

  .introduction {
    max-width: 500px;
  }

  .timeline {
    margin-left: 11px;
  }

  .timeline-entry {
    padding-left: 26px;
  }

  .experience-card {
    padding: 20px;
    border-radius: 18px;
  }

  .technologies {
    gap: 10px;
  }

  .technologies li {
    font-size: 16px;
    padding: 4px 12px;
  }
}
</style>
