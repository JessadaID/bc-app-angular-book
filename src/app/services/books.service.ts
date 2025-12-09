import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../interfaces/book';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
  private readonly apiUrl = environment.apiUrl;
    private readonly http = inject(HttpClient);
  
    public index(): Observable<Book[]> {
      return this.http.get<Book[]>(`${this.apiUrl}/api/v1/books`);
    }
  
    public get(id: number): Observable<Book> {
      return this.http.get<Book>(`${this.apiUrl}/api/v1/books/${id}`);
    }

    public create( book: Book): Observable<Book>{
      return this.http.post<Book>(`${this.apiUrl}/api/v1/books`,book);
    }

    public update(id: number, book: Book): Observable<Book> {
      return this.http.put<Book>(`${this.apiUrl}/api/v1/books/${id}`, book);
    }

    public delete(id: number): Observable<Book> {
      return this.http.delete<Book>(`${this.apiUrl}/api/v1/books/${id}`);
    }
}
