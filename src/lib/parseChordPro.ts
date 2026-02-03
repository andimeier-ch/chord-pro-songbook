import ChordSheetJS, { ChordLyricsPair, Tag } from 'chordsheetjs';
import type { Paragraph } from 'chordsheetjs';

export type ParagraphLine = string;

export type ParagraphObject = {
  id: number;
  heading: string;
  lines: ParagraphLine[];
};

export type SongData = {
  title: string;
  artist: string;
  copyright: string;
  paragraphs: ParagraphObject[];
};

/**
 * ChordSheetJS documentation: https://martijnversluis.github.io/ChordSheetJS/
 */
export function parseChordPro(chordProCode: string): SongData {
  const parser = new ChordSheetJS.ChordProParser();
  const song = parser.parse(chordProCode);
  const metadata = song.metadata.metadata;

  return {
    title: (metadata.title || '') as string,
    artist: (metadata.artist || '') as string,
    copyright: (metadata.copyright || '') as string,
    paragraphs: transformParagraphs(song.bodyParagraphs),
  };
}

function transformParagraphs(paragraphData: Paragraph[]): ParagraphObject[] {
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
