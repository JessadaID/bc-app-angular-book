import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Author } from '../interfaces/author';

@Injectable({
  providedIn: 'root',
})
export class AuthorsService {
  private readonly apiUrl = environment.apiUrl;
    private readonly http = inject(HttpClient);
  
    public index(): Observable<Author[]> {
      return this.http.get<Author[]>(`${this.apiUrl}/api/v1/authors`);
    }
  
    public get(id: number): Observable<Author> {
      return this.http.get<Author>(`${this.apiUrl}/api/v1/authors/${id}`);
    }

    public create( author: Author): Observable<Author>{
      return this.http.post<Author>(`${this.apiUrl}/api/v1/authors`,author);
    }

    public update(id: number, author: Author): Observable<Author> {
      return this.http.put<Author>(`${this.apiUrl}/api/v1/authors/${id}`, author);
    }

    public delete(id: number): Observable<Author> {
      return this.http.delete<Author>(`${this.apiUrl}/api/v1/authors/${id}`);
    }
  }

