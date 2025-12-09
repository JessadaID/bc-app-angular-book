import { Component, inject, signal } from '@angular/core';
import { CategoriesService } from '../../services/categories.service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatDialog} from '@angular/material/dialog';
import { Category } from '../../interfaces/category';
import { CategoryComponent } from '../category/category.component';
import { switchMap, tap } from 'rxjs';
@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent {
  private readonly categoryService = inject(CategoriesService);
  private readonly dialog = inject(MatDialog);

  private refresh = signal(0);
  public categories = toSignal(
    toObservable(this.refresh).pipe(switchMap(() => this.categoryService.index())),
    {
      initialValue: [],
    }
  );

  public openDialog(category:Category):void {
    const dialogRef = this.dialog.open(CategoryComponent, {height:'400px',width:'600px'})

    // ส่งข้อมูลไป dialog
    dialogRef.componentInstance.category = category;


    dialogRef.afterClosed().subscribe((result)=>{
      if (result){
        // เรียกใช้ service update
        this.categoryService.update(category.id,result).pipe(tap(()=>{
          this.refresh.update((v)=>
            v+1
          )
        })).subscribe();
      }
    })

  }
}
