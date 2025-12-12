

import { Component, inject, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Book } from '../../interfaces/book';
import { FormsModule, FormBuilder , ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { CategoriesService } from '../../services/categories.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthorsService } from '../../services/authors.service';
@Component({
  selector: 'app-book.component',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
})
export class BookComponent implements OnInit{
  public book: Book;
  public bookForm : FormGroup;

  // get all categories to edit form
  private readonly categoryService = inject(CategoriesService);
  public categories  = toSignal(this.categoryService.index())
  
  // private readonly authorService = inject(AuthorsService)
  // public authors = toSignal(this.authorService.index())

  private readonly dialog = inject(MatDialogRef)
  private readonly fb = inject(FormBuilder);

  ngOnInit(): void {
    this.initForm();
  }

  
  public closeDialog():void{
    this.dialog.close()
  }

    private initForm():void{
     this.bookForm = this.fb.group({
      title:['',Validators.required],
      category_id:['',Validators.required],
      description:[''],
      image_url:[''],
      price:['',Validators.required],
      // author_ids:[[]],
     })

     if (this.book){
      this.bookForm.patchValue(this.book);
      console.log(this.bookForm.value)
     }

  }
  public createBook():void{
    console.log(this.bookForm.value)
    this.dialog.close(
      {
        data:this.bookForm.value
      }
    )
  }

  public updateBook():void{
    this.dialog.close(
      {
        method:'update',
        data:this.bookForm.value
      }
    )
  }

  public deleteBook():void{
    this.dialog.close({
      method:'delete'
    })
  }
}
