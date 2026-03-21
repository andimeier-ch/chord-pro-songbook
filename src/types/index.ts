// ----------- Endpoint /songs.json

export interface Song {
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

// ----------- Endpoint /sets.json

export interface SongSet {
  slug: string;
  title: string;
  date: string;
  songsCount: number;
}

export interface SetListResponse {
  sets: {
    data: Record<string, SongSet>;
  };
}
