import { Injectable, computed, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

import { NoteApiService } from './note-api.service';

import { NoteModel } from '../models/note/note.model';

import { NoteResponse } from '../models/note/note-response.model';

// Google Keep colour palette
export const KEEP_COLORS = [
  '#ffffff',
  '#f28b82',
  '#fbbc04',
  '#fff475',
  '#ccff90',
  '#a7ffeb',
  '#cbf0f8',
  '#aecbfa',
  '#d7aefb',
  '#fdcfe8',
  '#e6c9a8',
  '#e8eaed'
];

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  private noteApi = inject(NoteApiService);
  private router = inject(Router);

  notes = signal<NoteModel[]>([]);
  searchKeyword = signal<string>('');
  selectedLabel = signal<string>('');

  activeNotes = computed(() => {
    let filtered = this.notes().filter(note => !note.archived && !note.deleted);
    const label = this.selectedLabel();
    if (label) {
      filtered = filtered.filter(n => n.noteLabels && n.noteLabels.some(nl => nl.label?.labelName === label));
    }
    return filtered.sort((a, b) => Number(b.pinned) - Number(a.pinned));
  });

  archivedNotes = computed(() =>
  this.notes().filter(note =>
    note.archived && !note.deleted
  )
);

trashedNotes = computed(() =>
  this.notes().filter(note =>
    note.deleted
  )
);



  //---------------------------------------------------------
  // Mapping
  //---------------------------------------------------------

  private mapNotes(response: NoteResponse[]): NoteModel[] {

    return response.map(note => ({

      id: note.id,

      title: note.title,

      content: note.description,

      color: note.backgroundColor,

      pinned: note.pin,

      archived: note.archive,

      deleted: note.trash,

      noteLabels: note.noteLabels || []

    }));

  }

  //---------------------------------------------------------
  // Dashboard
  //---------------------------------------------------------

  loadNotes(): void {

    this.noteApi.getActiveNotes().subscribe({

      next: response => {

        this.notes.set(this.mapNotes(response));

      },

      error: err => {

        console.error('Unable to load notes', err);

      }

    });

  }

  reloadCurrentView(): void {
    if (this.router.url.includes('/archive')) {
      this.loadArchivedNotes();
    } else if (this.router.url.includes('/trash')) {
      this.loadTrashNotes();
    } else {
      this.loadNotes();
    }
  }

  //---------------------------------------------------------
  // Search
  //---------------------------------------------------------

  search(keyword: string): void {
    this.searchKeyword.set(keyword.trim());
    if (!keyword.trim()) {
      this.reloadCurrentView();
      return;
    }

    this.noteApi.searchNotes(keyword).subscribe({
      next: response => {
        this.notes.set(this.mapNotes(response));
      },
      error: err => {
        console.error('Search failed', err);
      }
    });
  }

  //---------------------------------------------------------
  // Archive
  //---------------------------------------------------------

//  archive(id: number): void {

//   this.noteApi.toggleArchive(id).subscribe({

//     next: () => {

//       this.loadNotes();

//     },

//     error: err => {

//       console.error(err);

//     }

//   });

// }

  //---------------------------------------------------------
  // Trash
  //---------------------------------------------------------

//  moveToBin(id: number): void {

//   this.noteApi.toggleTrash(id).subscribe({

//     next: () => {

//       this.loadNotes();

//     },

//     error: err => {

//       console.error(err);

//     }

//   });

// }

  //---------------------------------------------------------
  // Create Note
  //---------------------------------------------------------

  addNote(

    title: string,

    description: string,

    color = '#ffffff',

    pinned = false,

    archived = false

  ): void {

    this.noteApi.createNote({

      title,

      description,

      reminder: new Date(),

      backgroundColor: color,

      image: ''

    }).subscribe({

      next: response => {

        this.reloadCurrentView();

        if (pinned) {

          this.togglePin(response.id);

        }

        if (archived) {

          this.archive(response.id);

        }

      },

      error: err => {

        console.error(err);

      }

    });

  }

  //---------------------------------------------------------
  // Pin
  //---------------------------------------------------------

  togglePin(id: number): void {

    this.noteApi.togglePin(id).subscribe({

      next: () => {

        this.reloadCurrentView();

      },

      error: err => {

        console.error(err);

      }

    });

  }

  //---------------------------------------------------------
  // Archive
  //---------------------------------------------------------

  archive(id: number): void {

    this.noteApi.toggleArchive(id).subscribe({

      next: () => {

        this.reloadCurrentView();

      },

      error: err => {

        console.error(err);

      }

    });

  }


  loadArchivedNotes(): void {

  this.noteApi.getArchivedNotes().subscribe({

    next: response => {

      this.notes.set(this.mapNotes(response));

    },

    error: err => {

      console.error(err);

    }

  });

}

  //---------------------------------------------------------
  // Trash
  //---------------------------------------------------------

  moveToBin(id: number): void {

    this.noteApi.toggleTrash(id).subscribe({

      next: () => {

        this.reloadCurrentView();

      },

      error: err => {

        console.error(err);

      }

    });

  }

  deleteForever(id: number): void {

    this.noteApi.deleteNote(id).subscribe({

      next: () => {

        this.reloadCurrentView();

      },

      error: err => {

        console.error(err);

      }

    });

  }

  loadTrashNotes(): void {

  this.noteApi.getTrashedNotes().subscribe({

    next: response => {

      this.notes.set(this.mapNotes(response));

    },

    error: err => {

      console.error(err);

    }

  });

}

  //---------------------------------------------------------
  // Update Note
  //---------------------------------------------------------

  updateNote(id: number, title: string, content: string, color: string): void {
    this.noteApi.updateNote(id, {
      title,
      description: content,
      backgroundColor: color,
      reminder: new Date(),
      image: ''
    }).subscribe({
      next: () => {
        this.reloadCurrentView();
      },
      error: err => {
        console.error(err);
      }
    });
  }

  //---------------------------------------------------------
  // Color
  //---------------------------------------------------------

  setColor(id: number, color: string): void {

    // TODO:
    // This will call UpdateNote API later.

    console.log('Color update pending', id, color);

  }

}