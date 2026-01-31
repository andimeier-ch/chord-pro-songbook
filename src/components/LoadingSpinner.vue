<script setup lang="ts">
import Spinner from '@/components/ui/spinner/Spinner.vue';

defineProps<{
  isLoading: boolean;
}>();
</script>

<template>
  <div v-if="isLoading" class="flex justify-center items-center min-h-screen">
    <Spinner class="size-8" />
  </div>
</template>
