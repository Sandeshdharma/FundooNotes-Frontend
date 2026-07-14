import { Injectable, inject, signal } from '@angular/core';

import { CollaboratorApiService } from './collaborator-api.service';

import { Collaborator } from '../models/collaborator/collaborator.model';

@Injectable({
  providedIn: 'root'
})
export class CollaboratorService {

  private api = inject(CollaboratorApiService);

  collaborators = signal<Collaborator[]>([]);

  //----------------------------------------------

  loadCollaborators(
    noteId: number
  ): void {

    this.api.getCollaborators(noteId)

      .subscribe({

        next: (data) => {

          this.collaborators.set(data);

        },

        error: err => {

          console.error(err);

        }

      });

  }

  //----------------------------------------------

  addCollaborator(
    noteId: number,
    email: string
  ): void {

    this.api.addCollaborator(noteId, email)

      .subscribe({

        next: () => {

          this.loadCollaborators(noteId);

        },

        error: err => {

          console.error(err);

        }

      });

  }

  //----------------------------------------------

  removeCollaborator(
    noteId: number,
    email: string
  ): void {

    this.api.removeCollaborator(noteId, email)

      .subscribe({

        next: () => {

          this.loadCollaborators(noteId);

        },

        error: err => {

          console.error(err);

        }

      });

  }

}