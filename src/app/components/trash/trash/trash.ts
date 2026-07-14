import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotesListComponent } from '../../note/notes-list/notes-list';
import { NotesService } from '../../../services/notes.service';
@Component({
  selector: 'app-trash',
  standalone: true,
  imports: [
    CommonModule,
    NotesListComponent
  ],
  templateUrl: './trash.html',
  styleUrl: './trash.scss'
})
export class Trash {

  public notesService = inject(NotesService);

  ngOnInit() {

    this.notesService.loadTrashNotes();

  }

}