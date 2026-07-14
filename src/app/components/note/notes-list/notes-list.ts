import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { NoteCardComponent } from '../note-card/note-card';
import { NotesService } from '../../../services/notes.service';
import { SidenavService } from '../../../services/sidenav.service';
import { NoteModel } from '../../../models/note/note.model';

import { Input, Signal, computed } from '@angular/core';

@Component({
  selector: 'app-notes-list',
  standalone: true,
  imports: [CommonModule, MatIconModule, NoteCardComponent],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.scss'
})
export class NotesListComponent {

  @Input({ required: true })
notes!: Signal<any[]>;

  pinnedNotes = computed(() => this.notes().filter(note => note.pinned));
  otherNotes = computed(() => this.notes().filter(note => !note.pinned));
  
 
  private sidenavService = inject(SidenavService);


  gridView = this.sidenavService.gridView;
  selectedIds = new Set<number>();

  toggleSelect(id: number): void {
    if (this.selectedIds.has(id)) {
      this.selectedIds.delete(id);
    } else {
      this.selectedIds.add(id);
    }
  }
}