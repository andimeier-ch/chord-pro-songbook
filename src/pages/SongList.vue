<script setup lang="ts">
import { ref } from 'vue';

interface Song {
  id: string;
  num: number;
  title: string;
  url: string;
  uuid: string;
}

const songs = ref<Song[]>([]);
const isLoading = ref<boolean>(false);

async function getSongs() {
  const baseURL = import.meta.env.VITE_CHORD_PRO_BASE_URL;
  const username = import.meta.env.VITE_CHORD_PRO_BASE_USERNAME;
  const password = import.meta.env.VITE_CHORD_PRO_BASE_PASSWORD;
  const base64Credentials = btoa(`${username}:${password}`);

  isLoading.value = true;

  const result = await fetch(`${baseURL}/api/songs`, {
    headers: {
      Authorization: `Basic ${base64Credentials}`,
      Accept: 'application/json',
    },
  });

  const body = await result.json();
  songs.value = body.data;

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
