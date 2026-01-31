<script setup lang="ts">
import TheHeading from './atoms/TheHeading.vue';

defineProps<{
  title: string;
}>();
</script>

<template>
  <header class="flex items-center pt-12 pb-4 px-page sticky -top-8 bg-white">
    <TheHeading hierarchy="1">{{ title }}</TheHeading>
  </header>
</template>
