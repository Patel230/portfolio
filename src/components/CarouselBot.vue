<template>
  <svg viewBox="0 0 190 112" fill="none" class="mascot" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="bot-shell" x2="0.3" y2="1">
        <stop stop-color="#fff" />
        <stop offset=".7" stop-color="#e7e8ff" />
        <stop offset="1" stop-color="#b5a7ff" />
      </linearGradient>
    </defs>
    <path d="M13 48 Q22 47 24 35 Q26 47 35 48 Q26 50 24 61 Q22 51 13 48Z" fill="#ffb625" />
    <path d="M151 26 Q161 24 163 12 Q165 24 175 26 Q165 28 163 39 Q161 28 151 26Z" fill="#ac80ff" />
    <g stroke="#201942" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <g class="head">
        <path class="antenna" d="M95 32 V13" />
        <circle cx="95" cy="10" r="7" fill="#ff78ac" />
        <rect x="33" y="52" width="124" height="30" rx="11" fill="#9484ff" />
        <rect x="43" y="27" width="104" height="73" rx="29" fill="url(#bot-shell)" />
        <rect x="54" y="39" width="82" height="47" rx="20" fill="#201942" />
        <g class="eyes" fill="#76fff1" stroke="none">
          <rect x="72" y="52" width="10" height="18" rx="5" />
          <rect x="108" y="52" width="10" height="18" rx="5" />
        </g>
        <path d="M89 68 Q95 76 101 68" stroke="#76fff1" stroke-width="3" />
        <path d="M65 70h5m50 0h5" stroke="#f98ab9" />
      </g>
      <g v-for="x in [41, 119]" :key="x" :transform="'translate(' + x + ' 89)'">
        <rect width="30" height="19" rx="8" fill="url(#bot-shell)" />
        <path d="M10 12v5m10-5v5" stroke-width="2.5" />
      </g>
    </g>
  </svg>
</template>
<style scoped>
.mascot {
  position: absolute;
  left: 50%;
  bottom: 100%;
  transform: translate(-50%, 13%);
  width: clamp(130px, 12vw, 168px);
  overflow: visible;
  pointer-events: none;
  filter: drop-shadow(0 6px 8px #29246326);
}
/* The dark outline would disappear into the dark theme and leave the tip floating. */
[data-theme='dark'] .antenna {
  stroke: #9484ff;
}
.head,
.eyes {
  transform-box: fill-box;
  transform-origin: center;
}
@media (prefers-reduced-motion: no-preference) {
  .head {
    animation: peek 6s ease-in-out infinite;
  }
  .eyes {
    animation: blink 4.6s infinite;
  }
}
@keyframes peek {
  0%,
  100% {
    transform: translateY(1px) rotate(-4deg);
  }
  50% {
    transform: translateY(-4px) rotate(4deg);
  }
}
@keyframes blink {
  0%,
  42%,
  46%,
  100% {
    transform: scaleY(1);
  }
  44% {
    transform: scaleY(0.09);
  }
}
@media (max-width: 767px) {
  .mascot {
    width: 115px;
  }
}
</style>
