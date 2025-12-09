import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { BooksComponent } from './components/books/books.component';
import { AuthorsComponent } from './components/authors/authors.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { Testbug } from './components/testbug/testbug';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children:[
      {
        path:'',
        pathMatch:'full',
        redirectTo:'books',
      },
      {
        path:'books',
        component:BooksComponent,
      },
      {
        path:'authors',
        component:AuthorsComponent,
      },
      {
        path:'categories',
        component:CategoriesComponent,
      },
      {
        path:'testbug',
        component:Testbug,
      },
    ]
  },
  {
    path: '**',
    redirectTo: '',
  },
];
