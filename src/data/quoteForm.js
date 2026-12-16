export const quoteFormName = 'project-inquiry'

export const quoteFields = [
  {
    name: 'full-name',
    label: 'Full name',
    type: 'text',
    required: true,
    autocomplete: 'name',
    maxLength: 150,
  },
  {
    name: 'business-name',
    label: 'Business name',
    type: 'text',
    autocomplete: 'organization',
    maxLength: 200,
  },
  {
    name: 'email',
    label: 'Email address',
    type: 'email',
    required: true,
    autocomplete: 'email',
    maxLength: 254,
  },
  { name: 'phone', label: 'Phone number', type: 'tel', autocomplete: 'tel', maxLength: 50 },
  {
    name: 'website',
    label: 'Current website',
    type: 'url',
    autocomplete: 'url',
    placeholder: 'https://example.com',
    maxLength: 2000,
    wide: true,
  },
  {
    name: 'service',
    label: 'What are you looking for?',
    type: 'select',
    required: true,
    wide: true,
    options: [
      'A new website',
      'Website redesign',
      'Product catalog',
      'Online store',
      'Custom web application',
      'Website maintenance',
      'Something else',
      "I'm not sure yet",
    ],
  },
  {
    name: 'budget',
    label: 'Estimated budget',
    type: 'select',
    options: [
      'Under $500',
      '$500–$1,000',
      '$1,000–$2,000',
      '$2,000–$5,000',
      'Over $5,000',
      "I'm not sure yet",
    ],
  },
  {
    name: 'timeline',
    label: 'Desired timeline',
    type: 'select',
    options: [
      'As soon as possible',
      'Within one month',
      'Within three months',
      "I'm flexible",
      'Just exploring options',
    ],
  },
  {
    name: 'message',
    label: 'Tell me about your project',
    type: 'textarea',
    required: true,
    maxLength: 10000,
    wide: true,
  },
]

export const nextSteps = [
  {
    title: "I'll review your inquiry.",
    description: "I'll familiarize myself with your business and project requirements.",
  },
  {
    title: "We'll discuss your goals.",
    description:
      "If necessary, we'll schedule a short consultation to better understand your needs.",
  },
  {
    title: "You'll receive a proposal.",
    description:
      "I'll recommend a solution with a defined scope, estimated timeline and transparent pricing.",
  },
]
