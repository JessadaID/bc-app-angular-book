import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BooksService } from '../../services/books.service';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { BookDialogComponent } from './dialog/dialog'; // Import Dialog component
import { Book } from '../../interfaces/book';

@Component({
  selector: 'app-books',
  imports: [MatButtonModule],
  templateUrl: './books.html',
  styleUrl: './books.scss',
  standalone: true,
})
export class Books {
  private readonly categoryService = inject(BooksService);

  private readonly dialog = inject(MatDialog);

  public books = toSignal(this.categoryService.index());

  openBookDialog(book: Book): void {
    this.dialog.open(BookDialogComponent, {
      width: '600px',
      data: book
    });
  }
}
