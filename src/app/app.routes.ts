import { Routes } from '@angular/router';
import { Layout } from './components/layout/layout';
import { Books } from './components/books/books';
import { Authors } from './components/authors/authors';
import { Categories } from './components/categories/categories';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children:[
      {
        path:'',
        pathMatch:'full',
        redirectTo:'books',
      },
      {
        path:'books',
        component:Books,
      },
      {
        path:'authors',
        component:Authors,
      },
      {
        path:'categories',
        component:Categories,
      },
    ]
  },
  {
    path: '**',
    redirectTo: '',
  },
];
