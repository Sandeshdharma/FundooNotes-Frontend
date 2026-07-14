import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LabelService {
  private baseUrl = `${environment.apiUrl}/Label`;

  labels = signal<any[]>([]);

  constructor(private http: HttpClient) { }

  loadLabels(): void {
    this.getAllLabels().subscribe({
      next: (res: any) => {
        if (res.success) {
          this.labels.set(res.data);
        }
      }
    });
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  createLabel(labelName: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/CreateLabel`, { labelName }, { headers: this.getHeaders() }).pipe(
      tap(() => this.loadLabels())
    );
  }

  getAllLabels(): Observable<any> {
    return this.http.get(`${this.baseUrl}/GetAllLabels`, { headers: this.getHeaders() });
  }

  updateLabel(labelId: number, labelName: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/UpdateLabel/${labelId}`, { labelName }, { headers: this.getHeaders() }).pipe(
      tap(() => this.loadLabels())
    );
  }

  deleteLabel(labelId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/DeleteLabel/${labelId}`, { headers: this.getHeaders() }).pipe(
      tap(() => this.loadLabels())
    );
  }

  addLabelToNote(noteId: number, labelId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/AddLabelToNote?noteId=${noteId}&labelId=${labelId}`, {}, { headers: this.getHeaders() });
  }

  removeLabelFromNote(noteId: number, labelId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/RemoveLabelFromNote?noteId=${noteId}&labelId=${labelId}`, { headers: this.getHeaders() });
  }
}
