<script setup>
import QuoteInquiryForm from '@/components/Quote/QuoteInquiryForm.vue'
import QuoteNextSteps from '@/components/Quote/QuoteNextSteps.vue'
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-6 pt-12 pb-16 text-white sm:pt-16 sm:pb-20">
    <header class="mb-12 max-w-3xl">
      <p class="mb-3 text-sm font-semibold tracking-wide text-orange-400 uppercase">
        Get a free quote
      </p>
      <h1 class="text-4xl leading-tight font-extrabold sm:text-5xl">
        Tell me about your business.
      </h1>
      <p class="mt-6 text-base leading-relaxed text-gray-300 sm:text-lg">
        Every project starts with a conversation. Share a little about your business and what you're
        looking to achieve, and I'll help you explore the best options.
      </p>
      <p class="mt-4 text-sm leading-relaxed text-gray-400 sm:text-base">
        No commitment. No obligation. Just a conversation about how I can help.
      </p>
    </header>

    <div class="grid items-start gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12">
      <QuoteInquiryForm />
      <QuoteNextSteps />
    </div>

    <section aria-labelledby="quote-direct-contact" class="mt-12 border-t border-white/10 pt-8">
      <h2 id="quote-direct-contact" class="text-xl font-semibold">Prefer to reach out directly?</h2>
      <a
        href="mailto:developer@bayardolopez.com"
        class="mt-3 inline-block max-w-full break-all text-orange-400 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
        >developer@bayardolopez.com</a
      >
      <p class="mt-5 max-w-3xl text-sm leading-relaxed text-gray-400">
        For employment opportunities, professional collaborations, or general inquiries, feel free
        to
        <a
          href="mailto:developer@bayardolopez.com"
          class="text-gray-200 underline underline-offset-4 hover:text-orange-400"
          >email me directly</a
        >.
      </p>
    </section>
  </div>
</template>
