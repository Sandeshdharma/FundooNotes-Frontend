import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { NotesService, KEEP_COLORS } from '../../../services/notes.service';

import { EditNoteComponent } from '../edit-note/edit-note';
import { CollaboratorDialog } from '../../dialogs/collaborator-dialog/collaborator-dialog';
import { HighlightPipe } from '../../../pipes/highlight.pipe';
import { LabelService } from '../../../services/label.service';

@Component({
  selector: 'app-note-card',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatMenuModule,
    MatSnackBarModule,
    MatDialogModule,
    HighlightPipe
  ],
  templateUrl: './note-card.html',
  styleUrl: './note-card.scss'
})
export class NoteCardComponent {

  public notesService = inject(NotesService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  @Input({ required: true })
  note!: any;

  @Input()
  isSelected = false;

  colors = KEEP_COLORS;

  isPaletteOpen = false;

  private labelService = inject(LabelService);
  allLabels = this.labelService.labels;

  ngOnInit() {
    // Labels are now loaded by sidenav/app initialization, but we can ensure it's loaded if not
    if (this.allLabels().length === 0) {
      this.labelService.loadLabels();
    }
  }

  hasLabel(labelId: number): boolean {
    if (!this.note.noteLabels) return false;
    return this.note.noteLabels.some((nl: any) => nl.labelId === labelId);
  }

  toggleNoteLabel(label: any) {
    if (this.hasLabel(label.labelId)) {
      this.removeLabel(label.labelId);
    } else {
      this.addLabel(label.labelId, label);
    }
  }

  addLabel(labelId: number, labelData: any) {
    this.labelService.addLabelToNote(this.note.id, labelId).subscribe({
      next: (res: any) => {
        if (res.success) {
          if (!this.note.noteLabels) this.note.noteLabels = [];
          this.note.noteLabels.push({ labelId: labelId, noteId: this.note.id, label: labelData });
        }
      }
    });
  }

  removeLabel(labelId: number) {
    this.labelService.removeLabelFromNote(this.note.id, labelId).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.note.noteLabels = this.note.noteLabels.filter((nl: any) => nl.labelId !== labelId);
        }
      }
    });
  }

  //----------------------------------------------------
  // Palette
  //----------------------------------------------------

  togglePalette(): void {

    this.isPaletteOpen = !this.isPaletteOpen;

  }

  setColor(color: string): void {

    this.notesService.setColor(this.note.id, color);

    this.isPaletteOpen = false;

  }

  //----------------------------------------------------
  // Pin
  //----------------------------------------------------

  togglePin(): void {

    this.notesService.togglePin(this.note.id);

  }

  //----------------------------------------------------
  // Archive
  //----------------------------------------------------

  archive(): void {

    const message = this.note.archived
      ? 'Note unarchived'
      : 'Note archived';

    this.notesService.archive(this.note.id);

    const snackBarRef = this.snackBar.open(

      message,

      'Undo',

      {

        duration: 3000

      }

    );

    snackBarRef.onAction().subscribe(() => {

      this.notesService.archive(this.note.id);

    });

  }

  //----------------------------------------------------
  // Trash
  //----------------------------------------------------

  moveToBin(): void {

    this.notesService.moveToBin(this.note.id);

  }

  restore(): void {

    this.notesService.moveToBin(this.note.id);

  }

  deleteForever(): void {

    this.notesService.deleteForever(this.note.id);

  }

  //----------------------------------------------------
  // Edit Note
  //----------------------------------------------------

  openEditDialog(): void {

    if (this.note.deleted) {

      return;

    }

    this.dialog.open(EditNoteComponent, {

      width: '600px',

      panelClass: 'edit-note-dialog-container',

      data: {

        note: this.note

      }

    });

  }

  //----------------------------------------------------
  // Collaborator
  //----------------------------------------------------

  openCollaboratorDialog(): void {

    this.dialog.open(CollaboratorDialog, {

      width: '500px',

      data: this.note   // ✅ Correct (no parentheses)

    });

  }

}