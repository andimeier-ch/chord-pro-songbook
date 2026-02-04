<script setup lang="ts">
import type { Component } from 'vue';
import Button from './ui/button/Button.vue';

defineProps<{
  icon: Component;
  disabled?: boolean;
}>();
</script>

<template>
  <Button
    variant="outline"
    size="icon-lg"
    class="rounded-full bg-transparent"
    :disabled="disabled"
  >
    <component :is="icon" class="size-6" />
  </Button>
</template>
