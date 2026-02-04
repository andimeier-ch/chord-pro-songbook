<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next';
import { useDark, useToggle } from '@vueuse/core';
import RoundIconButton from './RoundIconButton.vue';
import { computed } from 'vue';

const isDark = useDark();
const toggleDark = useToggle(isDark);

const icon = computed(() => (isDark.value ? Sun : Moon));
</script>

<template>
  <RoundIconButton :icon="icon" @click="toggleDark()" />
</template>
