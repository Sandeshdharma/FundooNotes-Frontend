import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotesListComponent } from '../../note/notes-list/notes-list';
import { NotesService } from '../../../services/notes.service';

@Component({
  selector: 'app-archive',
  standalone: true,
  imports: [
    CommonModule,
    NotesListComponent
  ],
  templateUrl: './archive.html',
  styleUrl: './archive.scss'
})
export class Archive {

  public notesService = inject(NotesService);

  ngOnInit() {

    this.notesService.loadArchivedNotes();

  }

}