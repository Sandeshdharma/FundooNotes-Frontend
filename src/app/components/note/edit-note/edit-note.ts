import { Component, inject, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NotesService, KEEP_COLORS } from '../../../services/notes.service';

@Component({
  selector: 'app-edit-note',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './edit-note.html',
  styleUrl: './edit-note.scss'
})
export class EditNoteComponent {
  private notesService = inject(NotesService);
  private dialogRef = inject(MatDialogRef<EditNoteComponent>);

  note: any;
  editedTitle: string = '';
  editedContent: string = '';
  editedColor: string = '';
  isPaletteOpen: boolean = false;
  colors = KEEP_COLORS;

  constructor(@Inject(MAT_DIALOG_DATA) public data: { note: any }) {
    this.note = data.note;
    this.editedTitle = this.note.title || '';
    this.editedContent = this.note.content || '';
    this.editedColor = this.note.color || '#ffffff';
  }

  setColor(color: string): void {
    this.editedColor = color;
    this.isPaletteOpen = false;
  }

  close(): void {
    const hasChanges =
      this.editedTitle !== (this.note.title || '') ||
      this.editedContent !== (this.note.content || '') ||
      this.editedColor !== (this.note.color || '#ffffff');

    if (hasChanges) {
      this.notesService.updateNote(
        this.note.id,
        this.editedTitle,
        this.editedContent,
        this.editedColor
      );
    }
    this.dialogRef.close();
  }
}
