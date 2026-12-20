<template>
  <div class="simulation">
    <p>
      Simulated telemetry from one tractor, with one update expected each minute. Try a longer wait
      to see which alerts disappear.
    </p>
    <label>
      <span
        >Alert after <strong>{{ wait }} {{ wait === 1 ? 'minute' : 'minutes' }}</strong> without
        updates</span
      >
      <input
        v-model.number="wait"
        type="range"
        min="1"
        max="5"
        step="1"
        aria-label="Minutes without updates before alert"
        :aria-valuetext="wait + (wait === 1 ? ' minute' : ' minutes')"
      />
    </label>
    <div class="timeline" aria-hidden="true">
      <span
        v-for="(age, index) in ages"
        :key="index"
        :class="{ missing: age > 0, alert: age === wait }"
      >
        <Bell v-if="age === wait" :size="15" />
      </span>
    </div>
    <div class="legend" aria-hidden="true">
      <span>Received</span><span>Missing</span><span>Alert</span>
    </div>
    <output aria-live="polite" aria-atomic="true">
      <strong>{{ count }} {{ count === 1 ? 'alert' : 'alerts' }}</strong>
      <span v-if="count === 2"
        >Both the one-minute gap and the four-minute gap trigger an alert.</span
      >
      <span v-else-if="count === 1"
        >Only the four-minute gap triggers an alert, after {{ wait }} minutes.</span
      >
      <span v-else
        >Both gaps end before the five-minute threshold. The four-minute gap goes unreported.</span
      >
    </output>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Bell } from 'lucide-vue-next'

const wait = ref(2)
// Minutes since the last message at each tick. Fire only once per gap.
const ages = [0, 0, 0, 1, 0, 0, 0, 1, 2, 3, 4, 0, 0, 0, 0]
const count = computed(() => ages.filter(age => age === wait.value).length)
</script>

<style scoped>
.simulation {
  --received: #70e4cd;
  --missing: #696593;
  --alert: #ffbe65;
  font-size: 0.94rem;
  color: #e3e3fa;
}
.simulation p {
  color: inherit;
  margin: 4px 0 14px;
}
label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0 20px;
}
label strong {
  color: white;
}
input {
  width: 100%;
  flex: 1 1 180px;
  min-width: 0;
  height: 44px;
  accent-color: var(--received);
  cursor: pointer;
}
.timeline {
  display: grid;
  grid-template-columns: repeat(15, minmax(0, 1fr));
  gap: clamp(2px, 0.45vw, 6px);
  margin: 10px 0;
}
.timeline span {
  display: grid;
  place-items: center;
  height: 36px;
  background: var(--received);
  border-radius: 5px;
  color: #211738;
}
.timeline svg {
  max-width: 100%;
}
.timeline .missing {
  background: repeating-linear-gradient(-45deg, var(--missing) 0 4px, #534f7e 4px 8px);
}
.timeline .alert {
  background: var(--alert);
}
.legend,
.legend span,
output {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 14px;
}
.legend {
  font-size: 0.8rem;
}
.legend span {
  gap: 6px;
}
.legend span::before {
  content: '';
  height: 9px;
  width: 9px;
  background: var(--received);
  border-radius: 3px;
}
.legend span:nth-child(2)::before {
  background: var(--missing);
}
.legend span:nth-child(3)::before {
  background: var(--alert);
}
output {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid #ffffff30;
}
output strong {
  color: var(--alert);
  font-family: var(--font-mono);
}
output span {
  flex: 1 1 250px;
}
@media (prefers-reduced-motion: no-preference) {
  .alert svg {
    animation: ring 340ms ease-out;
  }
}
@keyframes ring {
  33% {
    transform: rotate(18deg);
  }
  67% {
    transform: rotate(-14deg);
  }
}
</style>
