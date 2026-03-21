import { defineStore } from 'pinia';
import { computed } from 'vue';
import { useFetch } from '@/composables/useFetch';
import fetchSongData from '@/lib/fetchSongData';
import type { SongSet, SetListResponse } from '@/types';
import { useStorage } from '@vueuse/core';

const STORAGE_KEY = 'songbook-active-set-slug';

export const useSetsStore = defineStore('sets', () => {
  const { data, isLoading, error, execute } = useFetch<SetListResponse>();

  const sets = computed<SongSet[]>(() => {
    return Object.values(data.value?.sets?.data ?? {});
  });

  const activeSlug = useStorage(STORAGE_KEY, '');

  execute(() => fetchSongData('/sets.json'));

  return { sets, activeSlug, isLoading, error };
});
