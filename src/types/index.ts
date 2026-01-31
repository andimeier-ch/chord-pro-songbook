// ----------- Endpoint /songs

export interface Song {
  id: string;
  num: number;
  title: string;
  url: string;
  uuid: string;
}

export interface SongListResponse {
  code: number;
  data: Song[];
  pagination: {
    page: number;
    total: number;
    offset: number;
    limit: number;
  };
  status: string;
  type: string;
}

// ---------- Endpoint /json

export interface ChordProMetadata {
  type: 'metadata';
  name: string;
  value: string;
  humanName: string;
}

export interface ChordProBlock {
  text: string;
  chord?: string;
  originalChord?: string;
}

export interface ChrodProLine {
  type: 'line';
  text?: string;
  blocks?: ChordProBlock[];
}

export interface ChordProEmptyLine {
  type: 'empty_line';
}

export type ChordProData = (ChordProMetadata | ChrodProLine)[];

type SongTextParagraph = string[];
type SongTextHeading = string;

export type SongTextFormat = (SongTextParagraph | SongTextHeading)[];

// ------------- ChordSheetJS

export type ChordSheetJSMetadata = string | string[] | undefined;
