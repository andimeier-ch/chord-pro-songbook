<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next';
import TheHeading from './atoms/TheHeading.vue';
import Switch from './ui/switch/Switch.vue';
import { useDark, useToggle } from '@vueuse/core';
import { cn } from '@/lib/utils';

const props = defineProps<{
  title: string;
  background?: 'primary' | 'secondary' | 'background';
}>();

const backgroundColor = props.background ?? 'background';
const backgroundClasses = `bg-${backgroundColor}`;

const isDark = useDark();
const toggleDark = useToggle(isDark);
</script>

<template>
  <!-- <header class="py-4 px-page sticky top-0 bg-background"> -->
  <header :class="cn('py-4 px-page sticky top-0 bg-background', backgroundClasses)">
    <div class="flex justify-between items-center mb-4 text-secondary-foreground">
      <slot name="action">&nbsp;</slot>

      <Switch @update:model-value="toggleDark" :model-value="isDark">
        <template #thumb>
          <Moon v-if="isDark" :size="12" />
          <Sun v-else :size="12" />
        </template>
      </Switch>
    </div>

    <TheHeading hierarchy="1">{{ title }}</TheHeading>
  </header>
</template>
