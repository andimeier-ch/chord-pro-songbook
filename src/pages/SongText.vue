<script setup lang="ts">
import { fetchSongData, useFetch, LoadingSpinner, TheHeader, TheFooter, TheHeading, RoundIconButton } from '@chordpro/shared';
import { computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { ChevronLeft } from 'lucide-vue-next';
import { parseChordPro, type SongData } from '@/lib/parseChordPro';

const route = useRoute();
const slug = route.params.slug as string;

const { data, isLoading, execute } = useFetch<SongData>();

const title = computed(() => data.value?.title ?? '');
const artist = computed(() => data.value?.artist ?? '');
const copyright = computed(() => data.value?.copyright ?? '');
const paragraphs = computed(() => data.value?.paragraphs ?? []);

execute(async () => {
  const result = await fetchSongData(`/songs/${slug}.chordpro`);
  return parseChordPro(result);
});
</script>

<template>
  <LoadingSpinner :is-loading="isLoading" />

  <TheHeader :title="title">
    <template #action>
      <RouterLink to="/songs" class="inline-block">
        <RoundIconButton :icon="ChevronLeft" />
      </RouterLink>
    </template>
  </TheHeader>

  <main class="px-page">
    <template v-for="paragraph in paragraphs" :key="paragraph.id">
      <TheHeading hierarchy="2" class="mt-12 first:mt-4 mb-2">
        {{ paragraph.heading }}
      </TheHeading>

      <p class="mb-12">
        <template v-for="(line, index) in paragraph.lines" :key="`${paragraph.id}-${index}`">
          {{ line }}
          <br />
        </template>
      </p>
    </template>
  </main>

  <TheFooter :artist="artist" :copyright="copyright" />
</template>
