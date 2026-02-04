<script setup lang="ts">
import { ref } from 'vue';
import { ALargeSmall, Minus, Plus, Settings } from 'lucide-vue-next';
import RoundIconButton from './RoundIconButton.vue';
import DarkModeToggle from './DarkModeToggle.vue';
import ButtonGroup from './ui/button-group/ButtonGroup.vue';
import Popover from './ui/popover/Popover.vue';
import PopoverTrigger from './ui/popover/PopoverTrigger.vue';
import PopoverContent from './ui/popover/PopoverContent.vue';
import { useFontSize } from '@/composables/useFontSize';
import { useToggle } from '@vueuse/core';

const { currentSize, canIncrease, canDecrease, increase, decrease } = useFontSize();
const settingsAreVisible = ref<boolean>(false);
const toggleSettingVisibility = useToggle(settingsAreVisible);
</script>

<template>
  <div class="fixed bottom-4 w-full flex gap-x-4 justify-end px-page">
    <Transition name="settings">
      <ButtonGroup v-show="settingsAreVisible" aria-label="Settings">
        <Popover>
          <PopoverTrigger as-child>
            <RoundIconButton
              :icon="ALargeSmall"
              class="backdrop-blur-sm data-[state=open]:bg-secondary dark:data-[state=open]:bg-secondary"
            />
          </PopoverTrigger>

          <PopoverContent class="flex gap-x-4 justify-center items-center w-auto">
            <RoundIconButton :icon="Minus" :disabled="!canDecrease" @click="decrease" />
            <span class="text-lg font-medium min-w-12 text-center">{{ currentSize }}px</span>
            <RoundIconButton :icon="Plus" :disabled="!canIncrease" @click="increase" />
          </PopoverContent>
        </Popover>

        <DarkModeToggle class="backdrop-blur-md" />
      </ButtonGroup>
    </Transition>

    <RoundIconButton :icon="Settings" @click="toggleSettingVisibility()" class="backdrop-blur-md" />
  </div>
</template>

<style scoped>
.settings-enter-from,
.settings-leave-to {
  opacity: 0;
  transform: translateX(4rem) scale(0.5);
}

.settings-enter-to,
.settings-leave-from {
  opacity: 1;
  transform: translateX(0);
}

.settings-enter-active,
.settings-leave-active {
  transition-property: opacity, transform;
  transition: 0.3s cubic-bezier(0.18, 0.89, 0.33, 1.46);
}
</style>
