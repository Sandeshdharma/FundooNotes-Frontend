import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

import { Collaborator } from '../models/collaborator/collaborator.model';

@Injectable({
  providedIn: 'root'
})
export class CollaboratorApiService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  //----------------------------------------------------
  // Get Collaborators
  //----------------------------------------------------

  getCollaborators(
    noteId: number
  ): Observable<Collaborator[]> {

    return this.http.get<Collaborator[]>(

      `${this.apiUrl}/Collaborator/GetCollaborators?noteId=${noteId}`

    );

  }

  //----------------------------------------------------
  // Add Collaborator
  //----------------------------------------------------

  addCollaborator(
    noteId: number,
    email: string
  ): Observable<any> {

    return this.http.post(

      `${this.apiUrl}/Collaborator/AddCollaborator?noteId=${noteId}&email=${email}`,

      {}

    );

  }

  //----------------------------------------------------
  // Remove Collaborator
  //----------------------------------------------------

  removeCollaborator(
    noteId: number,
    email: string
  ): Observable<any> {

    return this.http.delete(

      `${this.apiUrl}/Collaborator/RemoveCollaborator?noteId=${noteId}&email=${email}`

    );

  }

}