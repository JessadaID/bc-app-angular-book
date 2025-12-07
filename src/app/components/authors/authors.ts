import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthorsService } from '../../services/authors.service';

@Component({
  selector: 'app-authors',
  imports: [],
  templateUrl: './authors.html',
  styleUrl: './authors.scss',
})
export class Authors {
  private readonly categoryService = inject(AuthorsService);
  public authors = toSignal(this.categoryService.index())
}
