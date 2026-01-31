<script setup lang="ts">
defineProps<{
  artist: string;
  copyright: string;
}>();
</script>

<template>
  <footer class="mt-24 px-page py-8 border-t text-sm">
    <p v-if="artist" class="mb-4">Text & Musik: {{ artist }}</p>
    <p v-if="copyright">&copy; {{ copyright }}</p>
  </footer>
</template>
