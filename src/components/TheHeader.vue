<script setup lang="ts">
import TheHeading from './atoms/TheHeading.vue';
import { cn } from '@/lib/utils';

const props = defineProps<{
  title?: string;
  background?: 'primary' | 'secondary' | 'background';
}>();

const backgroundColor = props.background ?? 'background';
const backgroundClasses = `bg-${backgroundColor}`;
</script>

<template>
  <header :class="cn('py-4 px-page sticky top-0 bg-background', backgroundClasses)">
    <div class="flex justify-between items-center mb-4 text-secondary-foreground">
      <slot name="action">&nbsp;</slot>
    </div>

    <slot name="title">
      <TheHeading hierarchy="1">{{ title }}</TheHeading>
    </slot>
  </header>
</template>
