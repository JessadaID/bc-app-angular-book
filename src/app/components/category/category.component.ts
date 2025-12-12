import { Component, inject } from '@angular/core';
import { Category } from '../../interfaces/category';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule, FormBuilder , ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-category.component',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss',
})
export class CategoryComponent {

  public category: Category;
  public categoryForm : FormGroup;

  private readonly dialog = inject(MatDialogRef)
  private readonly fb = inject(FormBuilder);

  ngOnInit(): void {
    this.initForm();
  }
  public closeDialog():void{
    this.dialog.close()
  }

    private initForm():void{
     this.categoryForm = this.fb.group({
      name:['',Validators.required],
      description:[''],
      image_url:[]
     })

     if (this.category){
      this.categoryForm.patchValue(this.category);
     }

  }

  public createCategory():void{
    this.dialog.close(
      {
        data:this.categoryForm.value
      }
    )
  }

  public updateCategory():void{
    this.dialog.close(
      {
        method:'update',
        data:this.categoryForm.value
      }
    )
  }

  public deleteCategory():void{
    this.dialog.close({
      method:'delete'
    })
  }
}
