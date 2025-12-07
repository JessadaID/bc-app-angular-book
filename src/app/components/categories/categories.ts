import { Component, inject } from '@angular/core';
import { CategoriesService } from '../../services/categories.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories {
  private readonly categoryService = inject(CategoriesService);
  public categories = toSignal(this.categoryService.index())
  
}
