<script setup>
import { computed, ref } from 'vue'
import BlogListItem from '@/components/Blog/BlogListItem.vue'
import HeroSection from '@/components/Blog/HeroSection.vue'
import BlogCategoryFilter from '@/components/Blog/BlogCategoryFilter.vue'
import {
  blogCategories,
  getBlogCategoryLabel,
  getFeaturedBlogPosts,
  getPublishedBlogPosts,
} from '@/data/blogPosts'

const selectedCategory = ref('all')
const posts = getPublishedBlogPosts()
const slides = getFeaturedBlogPosts()
const filteredPosts = computed(() =>
  selectedCategory.value === 'all'
    ? posts
    : posts.filter((post) => post.category === selectedCategory.value),
)
</script>

<template>
  <div class="mb-20 flex w-full flex-col items-center">
    <HeroSection v-if="slides.length" :slides="slides" />

    <section class="mt-10 w-full max-w-4xl px-6" aria-labelledby="blog-posts-heading">
      <h1 id="blog-posts-heading" class="mb-6 text-3xl font-semibold text-gray-100">Posts</h1>
      <BlogCategoryFilter v-model="selectedCategory" :categories="blogCategories" />
      <p class="mt-5 mb-6 text-sm text-gray-400" role="status" aria-live="polite">
        {{ filteredPosts.length }} {{ filteredPosts.length === 1 ? 'article' : 'articles' }}
        {{
          selectedCategory === 'all'
            ? 'across all categories'
            : `in ${getBlogCategoryLabel(selectedCategory)}`
        }}
      </p>
      <div id="blog-post-list">
        <ul v-if="filteredPosts.length" class="list-none space-y-6">
          <BlogListItem
            v-for="post in filteredPosts"
            :key="post.slug"
            :title="post.title"
            :excerpt="post.description"
            :last-updated="post.updated_at.split('T')[0]"
            :image-url="post.preview_image"
            :category="post.category"
            :to="`/blog/${post.slug}`"
          />
        </ul>
        <p
          v-else
          class="rounded-xl border border-white/10 bg-[#181818] p-6 leading-relaxed text-gray-300"
        >
          {{
            selectedCategory === 'all'
              ? 'No articles have been published yet.'
              : `No ${getBlogCategoryLabel(selectedCategory)} articles have been published yet.`
          }}
        </p>
      </div>
    </section>
  </div>
</template>
