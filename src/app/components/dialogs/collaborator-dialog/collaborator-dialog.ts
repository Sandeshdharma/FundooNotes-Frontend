import {
  Component,
  Inject,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { CollaboratorService } from '../../../services/Collaborator.Service';

@Component({
  selector: 'app-collaborator-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './collaborator-dialog.html',
  styleUrl: './collaborator-dialog.scss'
})
export class CollaboratorDialog implements OnInit {

  //-------------------------------------------------------
  // Services
  //-------------------------------------------------------

  private collaboratorService = inject(CollaboratorService);

  //-------------------------------------------------------
  // Signals
  //-------------------------------------------------------

  collaborators = this.collaboratorService.collaborators;

  //-------------------------------------------------------
  // Form Data
  //-------------------------------------------------------

  email = '';
  currentUserEmail = '';

  //-------------------------------------------------------
  // Owner Details
  //-------------------------------------------------------

  ownerFirstName = '';
  ownerLastName = '';
  ownerEmail = '';
  ownerInitial = '';

  //-------------------------------------------------------
  // Constructor
  //-------------------------------------------------------

  constructor(

    @Inject(MAT_DIALOG_DATA)
    public note: any,

    private dialogRef: MatDialogRef<CollaboratorDialog>

  ) {}

  //-------------------------------------------------------
  // Lifecycle
  //-------------------------------------------------------

  ngOnInit(): void {

    console.log('Selected Note : ', this.note);

    this.currentUserEmail = localStorage.getItem('email') || '';
    // Load true creator details from the Note object (checking both camelCase and PascalCase)
    this.ownerFirstName = this.note?.creatorFirstName || this.note?.CreatorFirstName || '';
    this.ownerLastName = this.note?.creatorLastName || this.note?.CreatorLastName || '';
    this.ownerEmail = this.note?.creatorEmail || this.note?.CreatorEmail || '';

    // (Fallback removed: backend provides the correct details if restarted)
    this.ownerInitial = this.ownerFirstName ? this.ownerFirstName.charAt(0) : '';

    if (this.note?.id) {

      this.collaboratorService.loadCollaborators(
        this.note.id
      );

    }

  }

  //-------------------------------------------------------
  // Add Collaborator
  //-------------------------------------------------------

  addCollaborator(): void {

    const email = this.email.trim();

    if (!email) {

      return;

    }

    this.collaboratorService.addCollaborator(

      this.note.id,

      email

    );

    this.email = '';

  }

  //-------------------------------------------------------
  // Remove Collaborator
  //-------------------------------------------------------

  removeCollaborator(email: string): void {

    this.collaboratorService.removeCollaborator(

      this.note.id,

      email

    );

  }

  //-------------------------------------------------------
  // Save & Close
  //-------------------------------------------------------

  save(): void {

    if (this.email.trim()) {
      this.addCollaborator();
    }
    this.close();

  }

  //-------------------------------------------------------
  // Close Dialog
  //-------------------------------------------------------

  close(): void {

    this.dialogRef.close();

  }

}