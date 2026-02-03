<script setup lang="ts">
defineProps<{
  hierarchy: '1' | '2';
}>();

const fontSizes = {
  1: '4xl',
  2: 'sm',
};
</script>

<template>
  <component
    :is="`h${hierarchy}`"
    class="font-bold text-secondary-foreground tracking-tight text-balance"
    :class="`text-${fontSizes[hierarchy]}`"
  >
    <slot />
  </component>
</template>
