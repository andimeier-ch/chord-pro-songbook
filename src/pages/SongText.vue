<script setup lang="ts">
import fetchSongData from '@/lib/fetchSongData';
import { ref } from 'vue';
import ChordSheetJS, { ChordLyricsPair, Tag } from 'chordsheetjs';
import type { Paragraph } from 'chordsheetjs';
import { useRoute, RouterLink } from 'vue-router';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import TheHeader from '@/components/TheHeader.vue';
import TheFooter from '@/components/TheFooter.vue';
import TheHeading from '@/components/atoms/TheHeading.vue';
import Button from '@/components/ui/button/Button.vue';
import { ChevronLeft } from 'lucide-vue-next';

type ParagraphLine = string;

type ParagraphObject = {
  id: number;
  heading: string;
  lines: ParagraphLine[];
};

const route = useRoute();
const uuid = route.params.uuid as string;

const isLoading = ref(false);
const title = ref<string>('');
const artist = ref<string>('');
const copyright = ref<string>('');
const paragraphs = ref<ParagraphObject[]>([]);

async function getSongText() {
  isLoading.value = true;

  const result = await fetchSongData(`/api/song/${uuid}/chordpro`);

  const {
    title: titleValue,
    artist: artistValue,
    copyright: copyrightValue,
    paragraphs: paragraphsValue,
  } = parseChordPro(result);

  title.value = titleValue;
  artist.value = artistValue;
  copyright.value = copyrightValue;
  paragraphs.value = paragraphsValue;

  isLoading.value = false;
}

/**
 * ChordSheetJS documentation: https://martijnversluis.github.io/ChordSheetJS/
 */
function parseChordPro(chordProCode: string) {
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

function formParagraphsData(paragraphData: Paragraph[]) {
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

getSongText();
</script>

<template>
  <LoadingSpinner :is-loading="isLoading" />

  <TheHeader :title="title">
    <template #action>
      <RouterLink to="/songs" class="inline-block -ml-4 text-link-foreground">
        <Button variant="ghost" size="lg">
          <ChevronLeft />
          Lieder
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
