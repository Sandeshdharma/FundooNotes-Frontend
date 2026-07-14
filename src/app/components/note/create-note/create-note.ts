import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NotesService, KEEP_COLORS } from '../../../services/notes.service';

@Component({
  selector: 'app-create-note',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatIconModule, 
    MatButtonModule, 
    MatTooltipModule
  ],
  templateUrl: './create-note.html',
  styleUrl: './create-note.scss'
})
export class CreateNoteComponent {
  private notesService = inject(NotesService);

  colors = KEEP_COLORS;
  isExpanded = false;
  newTitle = '';
  newContent = '';
  composerColor = '#ffffff';
  composerPinned = false;
  composerPaletteOpen = false;

  saveNote(archived = false): void {
    if (this.newTitle.trim() || this.newContent.trim()) {
      this.notesService.addNote(
        this.newTitle.trim(),
        this.newContent.trim(),
        this.composerColor,
        this.composerPinned,
        archived
      );
    }

    this.newTitle = '';
    this.newContent = '';
    this.composerColor = '#ffffff';
    this.composerPinned = false;
    this.composerPaletteOpen = false;
    this.isExpanded = false;
  }
}