import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { MasterComponent } from './shared/reusableComponents/master/master.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'master',
        component: MasterComponent
    }
];
