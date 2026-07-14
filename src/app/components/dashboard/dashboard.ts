import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidenav } from '../../shared/sidenav/sidenav';
import { RouterOutlet } from '@angular/router';



import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Sidenav,
    RouterOutlet

  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  public notesService = inject(NotesService);

  constructor() { this.notesService.loadNotes();

  }

}