// ----------- Endpoint /songs.json

interface Song {
  chordProURL: string;
  chordProURI: string;
  slug: string;
  num: number;
  title: string;
  uuid: string;
}

export interface SongListResponse {
  songs: {
    data: Song[];
  };
}
