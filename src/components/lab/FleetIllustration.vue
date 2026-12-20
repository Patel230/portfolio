<template>
  <svg
    viewBox="0 0 480 264"
    role="img"
    aria-label="Illustration of an autonomous tractor sending updates from a field to the cloud"
  >
    <defs>
      <linearGradient id="farm-sky" x2="0" y2="1">
        <stop stop-color="#736edd" />
        <stop offset=".72" stop-color="#f7b7bb" />
        <stop offset="1" stop-color="#ffe6ad" />
      </linearGradient>
      <linearGradient id="farm-soil" x2="0" y2="1">
        <stop stop-color="#62c6a9" />
        <stop offset="1" stop-color="#176c71" />
      </linearGradient>
    </defs>
    <path fill="url(#farm-sky)" d="M0 0H480V202H0z" />
    <circle fill="#ffe4a6" cx="91" cy="101" r="45" />
    <path fill="#a891cd" d="M0 108Q50 95 136 141T305 117T480 103V189H0Z" />
    <path fill="#6a66af" d="M0 145Q110 92 220 147T480 123V189H0Z" />
    <path fill="#3e517e" d="M0 128Q105 171 190 154T480 141V180H0Z" />
    <path fill="url(#farm-soil)" d="M0 166H480V264H0Z" />
    <path
      fill="#c6ea9a"
      opacity=".74"
      d="M0 178L192 166 0 189ZM0 207L201 166 0 226ZM0 264L210 166 59 264ZM145 264L221 166 190 264ZM244 264L231 166 284 264ZM345 264L238 166 402 264ZM480 246L252 166 480 224ZM480 201L263 166 480 189ZM480 179L280 166 480 172Z"
    />
    <g fill="#1d5260">
      <path
        v-for="x in [22, 39, 130, 391, 411, 456]"
        :key="x"
        :transform="'translate(' + x + ' 169)'"
        d="M-2 0V-8Q-16 -10 0 -47Q16 -10 2 -8V0Z"
      />
    </g>
    <ellipse cx="238" cy="222" rx="139" ry="10" fill="#152347" opacity=".32" />
    <g stroke="#202345" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <path fill="#363c61" d="M137 151H333V195H137Z" />
      <path fill="#62e5da" d="M195 123L212 87H249L270 165H194Z" />
      <path fill="#30385e" d="M205 130L240 90H249L260 130Z" stroke="none" />
      <path fill="white" d="M177 87L185 76H256L264 87Z" />
      <path fill="#ffb73e" d="M204 76V65H218V76" />
      <path fill="#fafaff" d="M150 125H214L239 147V179H142Z" />
      <path fill="#ffaf46" d="M244 130H305L337 144V176H245Z" />
      <path fill="#fff" d="M244 130H305L337 144H244Z" />
      <path d="M251 155H278M251 164H270M157 128Q205 110 226 149" fill="none" />
      <path fill="#6c7195" d="M145 142H127V168H145ZM333 168H353V184H333Z" />
      <g
        v-for="wheel in wheels"
        :key="wheel.x"
        :transform="'translate(' + wheel.x + ' ' + wheel.y + ') scale(' + wheel.scale + ')'"
      >
        <circle r="44" fill="#1d2141" stroke-dasharray="8 5" stroke-width="7" />
        <circle r="32" fill="#555779" />
        <circle r="24" fill="#dadcf4" />
        <circle r="10" fill="#74799b" />
      </g>
    </g>
    <path
      class="signal"
      d="M211 59V53Q211 36 229 36H356"
      stroke="#f5fdff"
      stroke-width="3"
      stroke-linecap="round"
      fill="none"
      stroke-dasharray="4 9"
    />
    <path d="M372 51A14 14 0 0 1 371 23A21 21 0 0 1 411 28A12 12 0 0 1 412 51Z" fill="#fffdff" />
  </svg>
</template>
<script setup>
const wheels = [
  { x: 178, y: 179, scale: 1 },
  { x: 308, y: 191, scale: 0.74 }
]
</script>
<style scoped>
svg {
  display: block;
  width: 100%;
  border-radius: 18px;
  align-self: center;
}
@media (prefers-reduced-motion: no-preference) {
  .signal {
    animation: transmit 1.8s linear 3;
  }
}
@keyframes transmit {
  to {
    stroke-dashoffset: -78;
  }
}
</style>
