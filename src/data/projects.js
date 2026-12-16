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
    caseStudy: {
      overview:
        'OptimaClean is a residential and commercial cleaning company based in Utah, United States. This business website introduces its services and helps potential customers request a cleaning quote.',
      challenge:
        'OptimaClean needed a professional online presence where potential customers could learn about its cleaning services and easily request a quote.',
      solution:
        "I designed and developed a responsive website that organizes the company's services, presents its brand consistently, and gives customers a straightforward way to contact the business.",
      screenshots: [
        {
          src: '/projects/optima.png',
          alt: 'OptimaClean homepage showing its cleaning service branding and Get a Quote button.',
          caption:
            'The homepage introduces the business and gives visitors a clear path to requesting a quote.',
        },
      ],
      responsibilities: [
        'Website design and responsive development.',
        'Service page structure and quote-request functionality.',
        'Content management system integration.',
        'Ongoing website maintenance and support.',
      ],
      outcome:
        'The company now has a dedicated website where customers can explore its residential, commercial and Airbnb cleaning services. Its content can be updated through a content management system, and the website receives ongoing maintenance and support.',
    },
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
    technologies: [
      {
        name: 'Nuxt',
        logo: '/technologies/nuxt.svg',
        description:
          'A framework for building websites and web applications with Vue. It provides the structure for creating pages and the experience visitors interact with.',
        usage:
          'Used to build OptimaClean’s responsive website, including its service pages and the customer-facing quote-request experience.',
        url: 'https://nuxt.com/',
      },
      {
        name: 'Strapi',
        logo: '/technologies/strapi.svg',
        description:
          'A content management system that lets a business manage website content in an editing dashboard, separately from the website’s design.',
        usage:
          'Provides the content management system for OptimaClean, making website content available to the Nuxt site and allowing it to be updated through an admin interface.',
        url: 'https://strapi.io/',
      },
      {
        name: 'Netlify',
        logo: '/technologies/netlify.svg',
        description:
          'A platform for publishing and hosting websites. It makes a website available to visitors online and provides a way to release updated versions as the business grows.',
        usage:
          'Used to deploy and host OptimaClean’s public-facing website, providing the online home for its service pages and a place to publish future website updates.',
        url: 'https://www.netlify.com/',
      },
      {
        name: 'Google Analytics',
        logo: '/technologies/google-analytics.svg',
        description:
          'A website analytics tool that helps businesses understand how visitors find their website and which pages they view, providing insight into how people explore its content.',
        usage:
          'Installed on OptimaClean to provide insight into website traffic and how visitors explore its cleaning services, helping the business better understand interest in its website.',
        url: 'https://marketingplatform.google.com/about/analytics/',
      },
    ],
  },
  {
    slug: 'bayardos-kitchen',
    url: 'https://blopez.siasani.com/',
    image: '/projects/cooking.png',
    name: 'Bayardo’s Kitchen',
    featured: 'secondary',
    independent: true,
    caseStudy: {
      overview:
        'Bayardo’s Kitchen is an independent recipe website built with WordPress and PHP. It is a personal project, not a website commissioned by a paying client.',
      challenge:
        'A recipe needs to be useful while someone is cooking, not just pleasant to read. The project explores how to make serving adjustments, measurement conversions and cooking instructions easier to use.',
      solution:
        'I developed a WordPress recipe website with adjustable servings, measurement conversions, printable recipes and step-by-step instructions, bringing practical cooking tools into the recipe experience.',
      screenshots: [
        {
          src: '/projects/cooking.png',
          alt: 'Bayardo’s Kitchen recipe page with a food photograph, recipe details, ingredients and instructions.',
          caption: 'A recipe page brings the dish, ingredients and cooking instructions together.',
        },
      ],
      responsibilities: [
        'Independent project planning and development.',
        'WordPress and PHP implementation.',
        'Recipe functionality, including serving adjustments and measurement conversions.',
        'Printable recipes and step-by-step instruction presentation.',
      ],
      outcome:
        'The result is a working recipe website where readers can explore recipes, adjust servings, convert measurements and print instructions. This independent project demonstrates practical WordPress development through a complete cooking experience.',
    },
    label: 'Web App',
    category: 'Web Apps',
    projectType: 'Recipe website',
    description:
      'A recipe website with adjustable servings, measurement conversions, printable recipes, and step-by-step cooking instructions.',
    technologies: [
      {
        name: 'WordPress',
        logo: '/technologies/wordpress.svg',
        description:
          'A website publishing and content management platform with an editing dashboard for managing pages, posts and media.',
        usage:
          'Provides the foundation for Bayardo’s Kitchen and the tools to publish and manage its recipe content.',
        url: 'https://wordpress.org/',
      },
      {
        name: 'PHP',
        logo: '/technologies/php.svg',
        description:
          'A programming language that runs on a web server. It powers WordPress and lets developers customize how a website works.',
        usage:
          'Used for the WordPress implementation and custom recipe functionality in Bayardo’s Kitchen.',
        url: 'https://www.php.net/',
      },
    ],
    keyFeatures: [
      'Adjustable servings.',
      'Measurement conversions.',
      'Printable recipes.',
      'Step-by-step cooking instructions.',
    ],
  },
]

export const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug)
