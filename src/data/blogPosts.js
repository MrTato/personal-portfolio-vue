import labradorContent from '@/content/blog/whats-it-like-living-with-a-labrador.md?raw'
import remoteWorkContent from '@/content/blog/what-i-like-the-most-about-remote-work-and-why-you.md?raw'
import awsS3DjangoContent from '@/content/blog/setting-aws-s3-as-the-default-file-storage-in-a-dj.md?raw'
import vueHeroCarouselContent from '@/content/blog/smooth-slides-with-vue-building-a-hero-carousel.md?raw'
import beatAndMotionContent from '@/content/blog/beat-and-motion-review.md?raw'

export const blogCategories = [
  { id: 'business-technology', label: 'Business & Technology' },
  { id: 'web-development', label: 'Web Development' },
  { id: 'personal', label: 'Personal' },
]

export function getBlogCategoryLabel(category) {
  return blogCategories.find(({ id }) => id === category)?.label || 'Uncategorized'
}

export const blogPosts = [
  {
    title: 'Beat & Motion: The Beautiful Reality of Chasing Your Dreams',
    slug: 'beat-and-motion-the-beautiful-reality-of-chasing-your-dreams',
    category: 'personal',
    description:
      "A beautiful manga about talent, ambition, love, and the courage to pursue your dreams. A story that ended too soon, but one I'll never forget.",
    author: 'Bayardo Lopez',
    updated_at: '2026-10-12',
    published: true,
    spotlight: true,
    preview_image: '/blog/beat-and-motion.png',
    cover_image: '/blog/beat-and-motion.png',
    content: beatAndMotionContent,
  },
  {
    title: 'Smooth Slides with Vue: Building a Hero Carousel',
    slug: 'smooth-slides-with-vue-building-a-hero-carousel',
    category: 'web-development',
    description:
      'How to do sliding animations for a Hero section carousel, as well as a little hack.',
    author: 'Bayardo Lopez',
    updated_at: '2026-07-10',
    published: true,
    spotlight: false,
    preview_image: '/blog/vue-hero-carousel.png',
    cover_image: '/blog/vue-hero-carousel.png',
    content: vueHeroCarouselContent,
  },
  {
    title: 'Setting AWS S3 as the Default File Storage in a Django Project',
    slug: 'setting-aws-s3-as-the-default-file-storage-in-a-dj',
    category: 'web-development',
    description:
      "Don't use DEFAULT_FILE_STORAGE. I will teach you the right way if you go right this way...",
    author: 'Bayardo Lopez',
    updated_at: '2026-07-09',
    published: true,
    spotlight: false,
    preview_image: '/blog/aws-s3-django-preview.png',
    cover_image: '/blog/aws-s3-django-cover.png',
    content: awsS3DjangoContent,
  },
  {
    title: 'What I like the most about Remote Work and why you should try it too',
    slug: 'what-i-like-the-most-about-remote-work-and-why-you',
    category: 'personal',
    description:
      'A personal look at how remote work brings freedom, focus, and flexibility—why it might be the upgrade your workday needs.',
    author: 'Marian Lopez',
    updated_at: '2026-07-09',
    published: true,
    spotlight: false,
    preview_image: '/blog/remote-work.png',
    cover_image: '/blog/remote-work.png',
    content: remoteWorkContent,
  },
  {
    title: 'What’s it like Living with a Labrador',
    slug: 'whats-it-like-living-with-a-labrador',
    category: 'personal',
    description:
      'Thinking of getting a Labrador? From endless energy to heart-melting loyalty (and fur everywhere), prepare to laugh, nod, and fall in love.',
    author: 'Marian Lopez',
    updated_at: '2026-07-05',
    published: true,
    spotlight: false,
    preview_image: '/blog/labrador.jpeg',
    cover_image: '/blog/labrador.jpeg',
    content: labradorContent,
  },
]

export function getPublishedBlogPosts() {
  const priority = (category) => {
    const index = blogCategories.findIndex(({ id }) => id === category)
    return index === -1 ? blogCategories.length : index
  }
  return blogPosts
    .filter((post) => post.published)
    .sort((a, b) => {
      return priority(a.category) - priority(b.category) || b.updated_at.localeCompare(a.updated_at)
    })
}

export function getFeaturedBlogPosts() {
  const posts = getPublishedBlogPosts()
  const businessPosts = posts.filter((post) => post.category === 'business-technology')
  const developmentPosts = posts.filter((post) => post.category === 'web-development')
  const developmentSpotlights = developmentPosts.filter((post) => post.spotlight)
  const otherSpotlights = posts.filter(
    (post) => post.spotlight && !['business-technology', 'web-development'].includes(post.category),
  )
  const featured = [
    ...businessPosts,
    ...(developmentSpotlights.length ? developmentSpotlights : developmentPosts.slice(0, 1)),
    ...otherSpotlights,
  ]
  return featured.length ? featured : posts.slice(0, 1)
}

export function getBlogPostBySlug(slug) {
  return getPublishedBlogPosts().find((post) => post.slug === slug)
}
