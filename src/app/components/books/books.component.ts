import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { BooksService } from '../../services/books.service';
import { MatDialog } from '@angular/material/dialog';
import { Book } from '../../interfaces/book';
import { BookComponent } from '../book/book.component';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-books',
  imports: [],
  templateUrl: './books.component.html',
  styleUrl: './books.component.scss',
  standalone: true,
})
export class BooksComponent {
  private readonly bookService = inject(BooksService);
  private readonly dialogRef = inject(MatDialog);

  private refresh = signal(0);
  public books = toSignal(
    toObservable(this.refresh).pipe(switchMap(() => this.bookService.index())),
    {
      initialValue: [],
    }
  );
 

  openBookDialog(book: Book): void {
    const dialogRef = this.dialogRef.open(BookComponent, {width:'600px'})
    // ส่งข้อมูลไป dialog
    dialogRef.componentInstance.book = book;
    dialogRef.afterClosed().subscribe((result)=>{
      
      if (result?.method == 'update'){
        this.bookService.update(book.id,result).pipe(tap(()=>{
        this.refresh.update((v)=>
          v+1
        )
      })).subscribe();
      }else if (result?.method == 'delete'){
        this.bookService.delete(book.id).pipe(tap(()=>{
          this.refresh.update((v)=>
            v+1
          )
        })).subscribe();
      }
    })
  }
}
