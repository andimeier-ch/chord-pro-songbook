<script setup lang="ts">
import fetchSongData from '@/lib/fetchSongData';
import { computed, watch } from 'vue';
import type { SongListResponse } from '@/types';
import ItemGroup from '@/components/ui/item/ItemGroup.vue';
import Item from '@/components/ui/item/Item.vue';
import ItemContent from '@/components/ui/item/ItemContent.vue';
import ItemActions from '@/components/ui/item/ItemActions.vue';
import ItemSeparator from '@/components/ui/item/ItemSeparator.vue';
import ItemTitle from '@/components/ui/item/ItemTitle.vue';
import { ChevronRight } from 'lucide-vue-next';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import ItemMedia from '@/components/ui/item/ItemMedia.vue';
import TheHeader from '@/components/TheHeader.vue';
import { useFetch } from '@/composables/useFetch';
import { storeToRefs } from 'pinia';
import { useSetsStore } from '@/stores/sets';
import Select from '@/components/ui/select/Select.vue';
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue';
import SelectValue from '@/components/ui/select/SelectValue.vue';
import SelectContent from '@/components/ui/select/SelectContent.vue';
import SelectItem from '@/components/ui/select/SelectItem.vue';

const { sets, activeSlug, isLoading: setsLoading } = storeToRefs(useSetsStore());

const { data, isLoading: songsLoading, execute } = useFetch<SongListResponse>();
const songs = computed(() => data.value?.songs?.data ?? []);

const isLoading = computed(() => setsLoading.value || songsLoading.value);

watch(
  activeSlug,
  (slug) => {
    if (slug) execute(() => fetchSongData(`/sets/${slug}.json`));
  },
  { immediate: true },
);
</script>

<template>
  <LoadingSpinner :is-loading="isLoading" />

  <TheHeader background="secondary">
    <template #title>
      <Select v-model="activeSlug">
        <SelectTrigger
          class="border-none shadow-none bg-transparent dark:bg-transparent px-0 h-auto gap-2 w-full text-4xl font-bold tracking-tight text-secondary-foreground hover:bg-transparent dark:hover:bg-transparent focus-visible:ring-0"
        >
          <SelectValue placeholder="Set wählen…" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem v-for="set in sets" :key="set.slug" :value="set.slug">
            {{ set.title }}
          </SelectItem>
        </SelectContent>
      </Select>
    </template>
  </TheHeader>

  <ItemGroup>
    <template v-for="song in songs" :key="song.uuid">
      <RouterLink :to="{ name: 'song', params: { slug: song.slug } }">
        <Item>
          <ItemMedia>{{ song.num }}</ItemMedia>

          <ItemContent>
            <ItemTitle>{{ song.title }}</ItemTitle>
          </ItemContent>

          <ItemActions><ChevronRight /></ItemActions>
        </Item>
      </RouterLink>

      <ItemSeparator></ItemSeparator>
    </template>
  </ItemGroup>
</template>

<style scoped></style>
