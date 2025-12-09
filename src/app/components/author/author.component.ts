import { Component, inject, OnInit } from '@angular/core';
import { Author } from '../../interfaces/author';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule, FormBuilder , ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-author.component',
  imports: [ FormsModule,ReactiveFormsModule],
  templateUrl: './author.component.html',
  styleUrl: './author.component.scss',
})
export class AuthorComponent implements OnInit {
  private readonly dialog = inject(MatDialogRef)
  private readonly fb = inject(FormBuilder)

  public author: Author;
  public authorForm : FormGroup;

  ngOnInit(): void {
    this.initForm();
  }

  private initForm():void{
     this.authorForm = this.fb.group({
      name:['',Validators.required],
      email:['',Validators.required],
      image_url:['']
     })

     if (this.author){
      this.authorForm.patchValue(this.author);
     }
  }

  public updateAuthor():void{
    this.dialog.close(
      {
        method:'update',
        data:this.authorForm.value
      }
    )
  }

  public deleteAuthor():void{
    this.dialog.close({
      method:'delete'
    })
  }

  public closeDialog():void{
    this.dialog.close()
  }
}
