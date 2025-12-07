import { Component , Inject } from '@angular/core';
import { MatDialogModule , MAT_DIALOG_DATA , MatDialogRef  } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Book } from '../../../interfaces/book';

@Component({
  selector: 'app-dialog',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
  standalone: true, 
})

export class BookDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<BookDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Book
    
  ) {}

  onClose(): void {
    this.dialogRef.close();
    
  }
}
