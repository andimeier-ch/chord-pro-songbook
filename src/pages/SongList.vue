<script setup lang="ts">
import fetchSongData from '@/lib/fetchSongData';
import { ref } from 'vue';
import type { Song, SongListResponse } from '@/types';

const songs = ref<Song[]>([]);
const isLoading = ref<boolean>(false);

async function getSongs() {
  isLoading.value = true;

  const songData: SongListResponse = await fetchSongData('/api/songs');
  songs.value = songData.data;

  isLoading.value = false;
}

getSongs();
</script>

<template>
  <p v-if="isLoading">Loading ...</p>

  <ul>
    <li v-for="song in songs" :key="song.num">{{ song.num }} {{ song.title }}</li>
  </ul>
</template>

<style scoped></style>
