<script setup>
defineProps({ technology: { type: Object, required: true } })
</script>

<template>
  <article class="flex flex-col rounded-xl border border-white/10 bg-[#181818] p-5 sm:p-6">
    <div class="flex items-center gap-4">
      <img
        :src="technology.logo"
        alt=""
        width="48"
        height="48"
        loading="lazy"
        class="size-12 shrink-0 object-contain"
      />
      <h3 class="text-xl font-semibold text-white">{{ technology.name }}</h3>
    </div>
    <div class="mt-5 mb-5 space-y-4 text-sm leading-relaxed text-gray-300">
      <div>
        <h4 class="mb-1 font-semibold text-white">What it does</h4>
        <p>{{ technology.description }}</p>
      </div>
      <div>
        <h4 class="mb-1 font-semibold text-white">How I used it</h4>
        <p>{{ technology.usage }}</p>
      </div>
    </div>
    <a
      :href="technology.url"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-auto self-start text-sm text-orange-400 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
      :aria-label="`Learn more about ${technology.name} (opens in a new tab)`"
    >
      Learn more about {{ technology.name }}
    </a>
  </article>
</template>
