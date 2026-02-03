<script setup lang="ts">
import fetchSongData from '@/lib/fetchSongData';
import { computed } from 'vue';
import ChordSheetJS, { ChordLyricsPair, Tag } from 'chordsheetjs';
import type { Paragraph } from 'chordsheetjs';
import { useRoute, RouterLink } from 'vue-router';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import TheHeader from '@/components/TheHeader.vue';
import TheFooter from '@/components/TheFooter.vue';
import TheHeading from '@/components/atoms/TheHeading.vue';
import Button from '@/components/ui/button/Button.vue';
import { ChevronLeft } from 'lucide-vue-next';
import { useFetch } from '@/composables/useFetch';

type ParagraphLine = string;

type ParagraphObject = {
  id: number;
  heading: string;
  lines: ParagraphLine[];
};

type ChordProData = {
  title: string;
  artist: string;
  copyright: string;
  paragraphs: ParagraphObject[];
};

const route = useRoute();
const uuid = route.params.uuid as string;

const { data: songData, isLoading, execute } = useFetch<ChordProData>();

const title = computed(() => songData.value?.title ?? '');
const artist = computed(() => songData.value?.artist ?? '');
const copyright = computed(() => songData.value?.copyright ?? '');
const paragraphs = computed(() => songData.value?.paragraphs ?? []);

/**
 * ChordSheetJS documentation: https://martijnversluis.github.io/ChordSheetJS/
 */
function parseChordPro(chordProCode: string): ChordProData {
  const parser = new ChordSheetJS.ChordProParser();
  const song = parser.parse(chordProCode);
  const metadata = song.metadata.metadata;

  return {
    title: (metadata.title || '') as string,
    artist: (metadata.artist || '') as string,
    copyright: (metadata.copyright || '') as string,
    paragraphs: formParagraphsData(song.bodyParagraphs),
  };
}

function formParagraphsData(paragraphData: Paragraph[]): ParagraphObject[] {
  const paragraphsArray: ParagraphObject[] = [];

  paragraphData.forEach((paragraph, index) => {
    const paragraphObject: ParagraphObject = {
      id: index,
      heading: '',
      lines: [],
    };

    paragraph.lines.forEach((line) => {
      const paragraphLine: string[] = [];

      line.items.forEach((item) => {
        if (item instanceof ChordLyricsPair && item.lyrics) {
          paragraphLine.push(item.lyrics);
        }

        if (item instanceof Tag && item.name && item.value) {
          paragraphObject.heading = item.value;
        }
      });

      if (paragraphLine.length > 0) {
        paragraphObject.lines.push(paragraphLine.join(' ').replace(/\s+/g, ' ').trim());
      }
    });

    paragraphsArray.push(paragraphObject);
  });

  return paragraphsArray;
}

execute(async () => {
  const result = await fetchSongData(`/api/song/${uuid}/chordpro`);
  return parseChordPro(result);
});
</script>

<template>
  <LoadingSpinner :is-loading="isLoading" />

  <TheHeader :title="title">
    <template #action>
      <RouterLink to="/songs" class="inline-block">
        <Button variant="outline" size="icon-lg" class="rounded-full">
          <ChevronLeft class="size-6" />
        </Button>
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
