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

function uuidWithoutProtocol(uuidWithProtocol: string): string {
  return uuidWithProtocol.replace('page://', '');
}

getSongs();
</script>

<template>
  <p v-if="isLoading">Loading ...</p>

  <ul>
    <li v-for="song in songs" :key="song.uuid">
      <RouterLink :to="{ name: 'song', params: { uuid: uuidWithoutProtocol(song.uuid) } }">
        {{ song.num }} {{ song.title }}
      </RouterLink>
    </li>
  </ul>
</template>

<style scoped></style>
