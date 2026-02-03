<script setup lang="ts">
import fetchSongData from '@/lib/fetchSongData';
import { ref } from 'vue';
import type { Song, SongListResponse } from '@/types';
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
  <LoadingSpinner :is-loading="isLoading" />

  <TheHeader title="FEG Langenthal Lieder" background="secondary" />

  <ItemGroup>
    <template v-for="song in songs" :key="song.uuid">
      <RouterLink :to="{ name: 'song', params: { uuid: uuidWithoutProtocol(song.uuid) } }">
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
