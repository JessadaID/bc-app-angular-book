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
  private readonly dialog = inject(MatDialog);

  private refresh = signal(0);
  public books = toSignal(
    toObservable(this.refresh).pipe(switchMap(() => this.bookService.index())),
    {
      initialValue: [],
    }
  );
   public createBook(): void {
     const dialogRef = this.dialog.open(BookComponent, { width: '600px',height:'600px' });
 
     dialogRef.afterClosed().subscribe((result) => {
       if (result?.data) {
         this.bookService
           .create(result.data)
           .pipe(
             tap(() => {
               this.refresh.update((v) => v + 1);
             })
           )
           .subscribe();
       }
     });
   }

  openBookDialog(book: Book): void {
    const dialogRef = this.dialog.open(BookComponent, {width:'600px',height:'600px'})
    // ส่งข้อมูลไป dialog
    dialogRef.componentInstance.book = book;
    dialogRef.afterClosed().subscribe((result)=>{

      if (result?.method == 'update'){
        this.bookService.update(book.id,result?.data).pipe(tap(()=>{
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
