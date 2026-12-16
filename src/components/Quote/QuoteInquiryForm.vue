<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { packageInquiryDetails, quoteFields, quoteFormName } from '@/data/quoteForm'
import { websitePackages } from '@/data/websitePackages'
import { submitQuoteInquiry } from '@/services/quoteInquiry'
import { roundedLinkBase, roundedLinkVariants } from '@/components/Common/roundedLinkStyles'

const values = reactive(
  Object.fromEntries([...quoteFields.map(({ name }) => [name, '']), ['bot-field', '']]),
)
const status = ref('idle')
const route = useRoute()
const router = useRouter()
const selectedPackage = computed(() => websitePackages.find(({ id }) => id === values.package))
const projectPrompt = computed(() => packageInquiryDetails[values.package]?.prompt)
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

watch(
  () => route.query.package,
  (id) => {
    const validId = websitePackages.some((plan) => plan.id === id) ? id : ''
    if (values.package === validId) return
    values.package = validId
    const details = packageInquiryDetails[validId]
    if (details) {
      const preserveRedesign =
        details.service === 'A new website' && values.service === 'Website redesign'
      if (!preserveRedesign) values.service = details.service
    }
  },
  { immediate: true },
)

function changePackage() {
  const details = packageInquiryDetails[values.package]
  if (details) {
    const preserveRedesign =
      details.service === 'A new website' && values.service === 'Website redesign'
    if (!preserveRedesign) values.service = details.service
  }
  const query = { ...route.query }
  if (values.package) query.package = values.package
  else delete query.package
  router.replace({ query, hash: route.hash })
}
const feedback = ref(null)
let controller
let timeout

const controlClass =
  'mt-2 block w-full rounded-lg border border-white/20 bg-[#0d0d0d] px-4 py-3 text-base text-white placeholder:text-gray-500 focus:border-orange-400 focus:outline-2 focus:outline-offset-2 focus:outline-orange-400 disabled:opacity-60'

function clearValidation(event) {
  event.target.setCustomValidity?.('')
}

async function submit(event) {
  if (status.value === 'submitting') return
  const form = event.currentTarget
  for (const field of quoteFields.filter(({ required }) => required)) {
    const control = form.elements.namedItem(field.name)
    control.setCustomValidity(values[field.name].trim() ? '' : 'Please complete this field.')
  }
  if (!form.reportValidity()) return

  status.value = 'submitting'
  controller = new AbortController()
  timeout = setTimeout(() => controller.abort(), 20000)
  try {
    // Vite's local server does not process Netlify Forms submissions.
    if (import.meta.env.DEV) throw new Error('Netlify Forms requires a deployed site')
    await submitQuoteInquiry(values, { signal: controller.signal })
    status.value = 'success'
  } catch {
    status.value = 'error'
  } finally {
    clearTimeout(timeout)
    await nextTick()
    feedback.value?.focus()
  }
}

onBeforeUnmount(() => {
  clearTimeout(timeout)
  controller?.abort()
})
</script>

<template>
  <section
    class="rounded-2xl border border-white/10 bg-[#181818] p-5 sm:p-8"
    aria-labelledby="inquiry-form-heading"
  >
    <h2 id="inquiry-form-heading" class="text-2xl font-bold text-white">Project inquiry</h2>
    <div
      v-if="status === 'success'"
      ref="feedback"
      tabindex="-1"
      role="status"
      class="mt-6 rounded-xl border border-green-400/30 bg-green-400/5 p-5 text-gray-200 focus:outline-none"
    >
      <h3 class="text-xl font-semibold text-green-300">Thank you for your inquiry.</h3>
      <p class="mt-3 leading-relaxed">
        I've received your project details. I'll review them and get in touch by email to discuss
        the next steps.
      </p>
    </div>
    <form
      v-else
      :name="quoteFormName"
      method="POST"
      action="/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      :aria-busy="status === 'submitting'"
      @submit.prevent="submit"
      @input="clearValidation"
      @change="clearValidation"
    >
      <p class="mt-2 text-sm leading-relaxed text-gray-400">
        Fields marked with an asterisk (*) are required. Everything else is optional.
      </p>
      <input type="hidden" name="form-name" :value="quoteFormName" />
      <div hidden aria-hidden="true">
        <label for="quote-bot-field">Leave this field empty</label>
        <input
          id="quote-bot-field"
          v-model="values['bot-field']"
          name="bot-field"
          autocomplete="off"
          tabindex="-1"
        />
      </div>
      <fieldset :disabled="status === 'submitting'" class="mt-6">
        <legend class="sr-only">Your contact information and project requirements</legend>
        <div aria-live="polite" aria-atomic="true" class="mb-6">
          <div v-if="selectedPackage" class="rounded-xl border border-orange-500/30 p-4">
            <p class="font-semibold text-white">Your starting point: {{ selectedPackage.name }}</p>
            <p class="mt-2 text-sm leading-relaxed text-gray-300">
              Starting at {{ currency.format(selectedPackage.startingPrice) }} · Estimated delivery:
              {{ selectedPackage.delivery }}
            </p>
          </div>
        </div>
        <div class="grid gap-5 sm:grid-cols-2">
          <div
            v-for="field in quoteFields"
            :key="field.name"
            :class="{ 'sm:col-span-2': field.wide }"
          >
            <label :for="`quote-${field.name}`" class="text-sm font-semibold text-white">
              {{ field.label }}
              <span v-if="field.required" class="text-orange-400" aria-hidden="true"> *</span>
              <span v-else class="font-normal text-gray-400"> (optional)</span>
            </label>
            <select
              v-if="field.type === 'select'"
              :id="`quote-${field.name}`"
              v-model="values[field.name]"
              :name="field.name"
              :required="field.required"
              :class="controlClass"
              @change="field.name === 'package' && changePackage()"
            >
              <option value="" :disabled="field.required">
                {{
                  field.emptyLabel ??
                  (field.required ? 'Select an option' : 'Select an option (optional)')
                }}
              </option>
              <option
                v-for="option in field.options"
                :key="option.value || option"
                :value="option.value || option"
              >
                {{ option.label || option }}
              </option>
            </select>
            <textarea
              v-else-if="field.type === 'textarea'"
              :id="`quote-${field.name}`"
              v-model="values[field.name]"
              :name="field.name"
              :required="field.required"
              :maxlength="field.maxLength"
              :placeholder="projectPrompt"
              :aria-describedby="projectPrompt ? 'quote-project-prompt' : undefined"
              rows="6"
              :class="[controlClass, 'min-h-36 resize-y']"
            ></textarea>
            <input
              v-else
              :id="`quote-${field.name}`"
              v-model="values[field.name]"
              :name="field.name"
              :type="field.type"
              :required="field.required"
              :autocomplete="field.autocomplete"
              :placeholder="field.placeholder"
              :maxlength="field.maxLength"
              :class="controlClass"
            />
            <p
              v-if="field.type === 'textarea' && projectPrompt"
              id="quote-project-prompt"
              class="mt-2 text-sm leading-relaxed text-gray-400"
            >
              {{ projectPrompt }}
            </p>
          </div>
        </div>
        <button
          type="submit"
          :disabled="status === 'submitting'"
          :class="[roundedLinkBase, roundedLinkVariants.primary]"
          class="mt-7 inline-flex min-h-12 w-full items-center justify-center px-6 py-3 font-semibold disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          {{ status === 'submitting' ? 'Sending your inquiry…' : 'Request a Free Quote' }}
        </button>
      </fieldset>
      <p v-if="status === 'submitting'" role="status" class="mt-4 text-sm text-gray-300">
        Please wait while your inquiry is sent.
      </p>
      <div
        v-if="status === 'error'"
        ref="feedback"
        tabindex="-1"
        role="alert"
        class="mt-5 rounded-lg border border-red-400/30 bg-red-400/5 p-4 text-sm leading-relaxed text-red-200 focus:outline-none"
      >
        We couldn't confirm your inquiry was received. Your answers are still here so you can try
        again, or
        <a href="mailto:developer@bayardolopez.com" class="underline underline-offset-4"
          >email me directly</a
        >.
      </div>
    </form>
  </section>
</template>
