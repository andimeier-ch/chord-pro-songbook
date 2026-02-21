<script setup lang="ts">
defineProps<{
  hierarchy: '1' | '2';
}>();

const fontSizes = {
  1: 'text-4xl',
  2: 'text-sm',
};
</script>

<template>
  <component
    :is="`h${hierarchy}`"
    class="font-bold text-secondary-foreground tracking-tight text-balance"
    :class="`${fontSizes[hierarchy]}`"
  >
    <slot />
  </component>
</template>
