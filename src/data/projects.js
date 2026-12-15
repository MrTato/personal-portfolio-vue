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
    description:
      'A cleaning service website for homes, Airbnb rentals, and commercial spaces across Utah, with service information and quote requests.',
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
    description:
      'A recipe website with adjustable servings, measurement conversions, printable recipes, and step-by-step cooking instructions.',
    technologies: ['WordPress', 'PHP'],
  },
]

export const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug)
