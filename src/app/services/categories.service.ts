import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../interfaces/category';

@Injectable({
  providedIn: 'root',
})

export class CategoriesService {
  private readonly apiUrl = environment.apiUrl;
  private readonly http = inject(HttpClient);

  public index(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/api/v1/categories`);
  }

  public get(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/api/v1/categories/${id}`);
  }

  public create( category: Category): Observable<Category>{
    return this.http.post<Category>(`${this.apiUrl}/api/v1/categories`,category);
  }

  public update(id: number, category: Category): Observable<Category> {
    return this.http.put<Category>(`${this.apiUrl}/api/v1/categories/${id}`, category);
  }

  public delete(id: number): Observable<Category> {
    return this.http.delete<Category>(`${this.apiUrl}/api/v1/categories/${id}`);
  }
}
