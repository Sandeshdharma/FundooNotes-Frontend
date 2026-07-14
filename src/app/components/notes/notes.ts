import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreateNoteComponent } from '../note/create-note/create-note';
import { NotesListComponent } from '../note/notes-list/notes-list';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [
    CommonModule,
    NotesListComponent,
    CreateNoteComponent
  ],
  templateUrl: './notes.html',
  styleUrl: './notes.scss'
})
export class Notes {

  public notesService = inject(NotesService);

  ngOnInit() {
    this.notesService.loadNotes();
  }

}