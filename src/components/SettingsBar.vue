<script setup lang="ts">
import { ALargeSmall, Minus, Plus } from 'lucide-vue-next';
import RoundIconButton from './RoundIconButton.vue';
import DarkModeToggle from './DarkModeToggle.vue';
import ButtonGroup from './ui/button-group/ButtonGroup.vue';
import Popover from './ui/popover/Popover.vue';
import PopoverTrigger from './ui/popover/PopoverTrigger.vue';
import PopoverContent from './ui/popover/PopoverContent.vue';
import { useFontSize } from '@/composables/useFontSize';

const { currentSize, canIncrease, canDecrease, increase, decrease } = useFontSize();
</script>

<template>
  <div class="fixed bottom-12 w-full flex justify-center">
    <ButtonGroup aria-label="Settings">
      <Popover>
        <PopoverTrigger as-child>
          <RoundIconButton
            :icon="ALargeSmall"
            class="backdrop-blur-sm data-[state=open]:bg-secondary dark:data-[state=open]:bg-secondary"
          />
        </PopoverTrigger>

        <PopoverContent class="flex gap-x-4 justify-center items-center w-auto">
          <RoundIconButton :icon="Minus" :disabled="!canDecrease" @click="decrease" />
          <span class="text-lg font-medium min-w-12 text-center">
            {{ currentSize }}px
          </span>
          <RoundIconButton :icon="Plus" :disabled="!canIncrease" @click="increase" />
        </PopoverContent>
      </Popover>

      <DarkModeToggle class="backdrop-blur-md" />
    </ButtonGroup>
  </div>
</template>
