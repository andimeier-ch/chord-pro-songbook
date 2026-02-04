import { useStorage } from '@vueuse/core';
import { computed, watch } from 'vue';

const FONT_SIZES = [14, 16, 18, 20, 24] as const;
const FONT_SIZE_LABELS = ['XS', 'S', 'M', 'L', 'XL'] as const;
const DEFAULT_INDEX = 2;
const STORAGE_KEY = 'songbook-font-size-index';

export function useFontSize() {
  // Persist index in localStorage
  const fontSizeIndex = useStorage(STORAGE_KEY, DEFAULT_INDEX);

  // Current size in pixels
  const currentSize = computed(() => FONT_SIZES[fontSizeIndex.value]);

  // Current size label
  const currentSizeLabel = computed(() => FONT_SIZE_LABELS[fontSizeIndex.value]);

  // Boundary checks for UI
  const canIncrease = computed(() => fontSizeIndex.value < FONT_SIZES.length - 1);
  const canDecrease = computed(() => fontSizeIndex.value > 0);

  // Actions
  function increase() {
    if (canIncrease.value) fontSizeIndex.value++;
  }

  function decrease() {
    if (canDecrease.value) fontSizeIndex.value--;
  }

  function reset() {
    fontSizeIndex.value = DEFAULT_INDEX;
  }

  // Apply font size to document root
  function applyFontSize() {
    document.documentElement.style.fontSize = `${currentSize.value}px`;
  }

  // Watch and apply on change (immediate: true for initialization)
  watch(currentSize, applyFontSize, { immediate: true });

  return {
    currentSizeLabel,
    fontSizeIndex,
    canIncrease,
    canDecrease,
    increase,
    decrease,
    reset,
  };
}
