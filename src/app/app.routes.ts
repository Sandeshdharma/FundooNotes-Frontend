import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Signup } from './components/auth/signup/signup';
import { ForgotPassword } from './components/auth/forgot-password/forgot-password';
import { ResetPassword } from './components/auth/reset-password/reset-password';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'signup',
    component: Signup
  },

  {
    path: 'forgot-password',
    component: ForgotPassword
  },

  {
    path: 'reset-password',
    component: ResetPassword
  },

  // {
  //   path: 'dashboard',
  //   loadComponent: () =>
  //       import('./components/dashboard/dashboard')
  //       .then(c => c.Dashboard)
  // },

  {

path:'dashboard',

canActivate:[authGuard],

loadComponent:()=>import('./components/dashboard/dashboard')

.then(c=>c.Dashboard),

children:[

{

path:'',

loadComponent:()=>import('./components/notes/notes')

.then(c=>c.Notes)

},

{

path:'archive',

loadComponent:()=>import('./components/archive/archive/archive')

.then(c=>c.Archive)

},

{

path:'trash',

loadComponent:()=>import('./components/trash/trash/trash')

.then(c=>c.Trash)

}

]

},

  {
  path: 'reset-password',
  loadComponent: () =>
    import('./components/auth/reset-password/reset-password')
      .then(m => m.ResetPassword)
  }



];