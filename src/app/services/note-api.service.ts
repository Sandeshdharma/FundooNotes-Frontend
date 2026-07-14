import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

import { NoteRequest } from '../models/note/note-request.model';

import { NoteResponse } from '../models/note/note-response.model';

import { Collaborator } from '../models/collaborator/collaborator.model';

@Injectable({
  providedIn: 'root'
})
export class NoteApiService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;


  //dashboard

  getActiveNotes(): Observable<NoteResponse[]> {

  return this.http.get<NoteResponse[]>(
    `${this.apiUrl}/Notes/GetAllActiveNotes`
  );

}

//create

createNote(note: NoteRequest): Observable<NoteResponse> {

  return this.http.post<NoteResponse>(
    `${this.apiUrl}/Notes/CreateNote`,
    note
  );

}

//Archive

toggleArchive(noteId: number): Observable<boolean> {

  return this.http.patch<boolean>(
    `${this.apiUrl}/Notes/ToggleArchive?noteId=${noteId}`,
    {}
  );

}


//trash

toggleTrash(noteId: number): Observable<boolean> {

  return this.http.patch<boolean>(
    `${this.apiUrl}/Notes/ToggleTrash?noteId=${noteId}`,
    {}
  );

}
//Archive 

getArchivedNotes(): Observable<NoteResponse[]> {

  return this.http.get<NoteResponse[]>(
    `${this.apiUrl}/Notes/GetArchivedNotes`
  );

}


//trash
getTrashedNotes(): Observable<NoteResponse[]> {

  return this.http.get<NoteResponse[]>(
    `${this.apiUrl}/Notes/GetTrashedNotes`
  );

}


//pin

togglePin(noteId: number): Observable<boolean> {

  return this.http.patch<boolean>(
    `${this.apiUrl}/Notes/TogglePin?noteId=${noteId}`,
    {}
  );

}


deleteNote(noteId: number): Observable<boolean> {

  return this.http.delete<boolean>(
    `${this.apiUrl}/Notes/DeleteForever?noteId=${noteId}`
  );

}

updateNote(
  noteId: number,
  note: NoteRequest
): Observable<NoteResponse> {

  return this.http.put<NoteResponse>(
    `${this.apiUrl}/Notes/UpdateNote?noteId=${noteId}`,
    note
  );

}

searchNotes(
  keyword: string
): Observable<NoteResponse[]> {

  return this.http.get<NoteResponse[]>(
    `${this.apiUrl}/Notes/SearchNotes?keyword=${keyword}`
  );

}

getCollaborators(noteId: number) {

  return this.http.get<Collaborator[]>(
    `${this.apiUrl}/Collaborator/GetCollaborators?noteId=${noteId}`
  );

}

addCollaborator(noteId: number, email: string) {

  return this.http.post<Collaborator>(
    `${this.apiUrl}/Collaborator/AddCollaborator?noteId=${noteId}&email=${email}`,
    {}
  );

}

removeCollaborator(noteId: number, email: string) {

  return this.http.delete(
    `${this.apiUrl}/Collaborator/RemoveCollaborator?noteId=${noteId}&email=${email}`
  );

}







}

