export const projects = [
  {
    slug: 'optimaclean',
    url: 'https://optimaclean.com',
    image: '/projects/optima.png',
    name: 'OptimaClean',
    featured: 'primary',
    headline: 'A professional online presence for a growing cleaning business.',
    featuredDescription:
      'A responsive website built for a US-based cleaning company, allowing potential customers to explore residential and commercial cleaning services, learn about the business and request quotes online.',
    caseStudy: '',
    label: 'Website',
    category: 'Websites',
    industry: 'Residential and commercial cleaning',
    location: 'Utah, United States',
    projectType: 'Business website',
    description:
      'A complete website designed to establish a professional online presence and give potential customers an easy way to explore services and request cleaning quotes.',
    keyFeatures: [
      'Dedicated service pages.',
      'Online quote requests.',
      'Mobile-friendly design.',
      'Content management.',
      'Search engine optimization.',
      'Website analytics.',
    ],
    technologies: ['Nuxt', 'Strapi', 'Netlify'],
  },
  {
    slug: 'bayardos-kitchen',
    url: 'https://blopez.siasani.com/',
    image: '/projects/cooking.png',
    name: 'Bayardo’s Kitchen',
    featured: 'secondary',
    caseStudy: '',
    label: 'Web App',
    category: 'Web Apps',
    projectType: 'Recipe website',
    description:
      'A recipe website with adjustable servings, measurement conversions, printable recipes, and step-by-step cooking instructions.',
    technologies: ['WordPress', 'PHP'],
    keyFeatures: [
      'Adjustable servings.',
      'Measurement conversions.',
      'Printable recipes.',
      'Step-by-step cooking instructions.',
    ],
  },
]

export const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug)
