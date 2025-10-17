import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { authClassGuard } from './shared/guard/auth-class.guard';

export const routes: Routes = [
    {
        path:'', 
       // component:HomeComponent
       loadComponent: async () => {
        return await  import('./pages/home/home.component').then( r=> r.HomeComponent)

    }
    },
    {
        path:'books',
        canActivate:[ authClassGuard],
        loadChildren: async () => {
            return await  import('./pages/books/books.routers').then( r=> r.routers)

        }
    },
    {
        path:'contact',
        loadComponent: async () => {
            return await  import('./pages/contact/contact.component').then( r=> r.ContactComponent)

        }
    },
    {
        path:'login',
        loadComponent: async () => {
            return await  import('./pages/login/login.component').then( r=> r.LoginComponent)

        }
    }
];
