<script setup lang="ts">
import TheHeading from './atoms/TheHeading.vue';

defineProps<{
  title: string;
}>();
</script>

<template>
  <header class="py-4 px-page sticky top-0 bg-white">
    <slot name="action" />

    <TheHeading hierarchy="1">{{ title }}</TheHeading>
  </header>
</template>
