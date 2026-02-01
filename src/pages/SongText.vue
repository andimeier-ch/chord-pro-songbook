<script setup lang="ts">
import fetchSongData from '@/lib/fetchSongData';
import { ref } from 'vue';
import ChordSheetJS from 'chordsheetjs';
import { useRoute } from 'vue-router';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import TheHeader from '@/components/TheHeader.vue';
import TheFooter from '@/components/TheFooter.vue';

const route = useRoute();
const uuid = route.params.uuid as string;

const songText = ref<string>('');
const title = ref<string>('');
const artist = ref<string>('');
const copyright = ref<string>('');
const isLoading = ref(false);

async function getSongText() {
  isLoading.value = true;

  const result = await fetchSongData(`/api/song/${uuid}/chordpro`);
  songText.value = parseChordPro(result);

  isLoading.value = false;
}

/**
 * ChordSheetJS documentation: https://martijnversluis.github.io/ChordSheetJS/
 */
function parseChordPro(chordProCode: string): string {
  const parser = new ChordSheetJS.ChordProParser();
  const song = parser.parse(chordProCode);

  const metadata = song.metadata.metadata;
  title.value = (metadata.title || '') as string;
  artist.value = (metadata.artist || '') as string;
  copyright.value = (metadata.copyright || '') as string;

  const formatter = new ChordSheetJS.HtmlDivFormatter();
  const disp = formatter.format(song);

  return disp;
}

getSongText();
</script>

<template>
  <LoadingSpinner :is-loading="isLoading" />

  <TheHeader :title="title" />

  <main class="px-page" v-html="songText"></main>

  <TheFooter :artist="artist" :copyright="copyright" />
</template>

<style>
.title,
.subtitle {
  display: none;
}

.paragraph {
  margin-bottom: 1.5rem;
}

.comment,
.label {
  margin-bottom: 0.2rem;
  font-weight: bold;
}

.row {
  display: flex;
  gap: 0 3px;
  align-items: end;
  flex-wrap: wrap;
}

.chord {
  display: none;
}

.column:has(.lyrics:empty) {
  display: none;
}
</style>
