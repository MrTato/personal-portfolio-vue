<template>
  <RouterLink
    :to="to"
    :class="{
      'lg:underline lg:decoration-orange-500 lg:decoration-3 lg:underline-offset-[12px]':
        $route.path === to || $route.path.startsWith(`${to}/`),
    }"
    class="w-full rounded-lg px-4 py-2 transition-colors duration-300 lg:w-auto lg:whitespace-nowrap lg:hover:bg-orange-500 lg:hover:text-white lg:hover:no-underline"
  >
    <slot></slot>
  </RouterLink>
</template>

<script>
export default {
  props: {
    to: {
      type: String,
      required: true,
    },
  },
}
</script>
