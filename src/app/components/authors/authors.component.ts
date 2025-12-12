import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AuthorsService } from '../../services/authors.service';
import { MatDialog } from '@angular/material/dialog';
import { Author } from '../../interfaces/author';
import { AuthorComponent } from '../author/author.component';
import { switchMap, tap } from 'rxjs/operators';
@Component({
  selector: 'app-authors',
  imports: [],
  templateUrl: './authors.component.html',
  styleUrl: './authors.component.scss',
})
export class AuthorsComponent {
  private readonly AuthorsService = inject(AuthorsService);
  private readonly dialog = inject(MatDialog);

  private refresh = signal(0);
  public authors = toSignal(
    toObservable(this.refresh).pipe(switchMap(() => this.AuthorsService.index())),
    {
      initialValue: [],
    }
  );

  public createAuthor(): void {
    const dialogRef = this.dialog.open(AuthorComponent, { width: '600px' });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.data) {
        this.AuthorsService.create(result.data)
          .pipe(
            tap(() => {
              this.refresh.update((v) => v + 1);
            })
          )
          .subscribe();
      }
    });
  }

  public openDialog(author: Author): void {
    const dialogRef = this.dialog.open(AuthorComponent, { width: '600px' });

    // ส่งข้อมูลไป dialog
    dialogRef.componentInstance.author = author;

    dialogRef.afterClosed().subscribe((result) => {
      // เรียกใช้ service update
      if (result?.method == 'update') {
        this.AuthorsService.update(author.id, result.data)
          .pipe(
            tap(() => {
              this.refresh.update((v) => v + 1);
            })
          )
          .subscribe();
      } else if (result?.method == 'delete') {
        this.AuthorsService.delete(author.id)
          .pipe(
            tap(() => {
              this.refresh.update((v) => v + 1);
            })
          )
          .subscribe();
      }
    });
  }
}
