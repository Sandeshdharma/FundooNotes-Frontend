export interface NoteModel {

  id: number;

  title: string;

  content: string;

  color: string;

  pinned: boolean;

  archived: boolean;

  deleted: boolean;

  noteLabels?: any[];

}