// // // // import { Routes } from '@angular/router';
// // // // import { Home } from './home/home';
// // // // import { Payroll } from './payroll/payroll';
// // // // import { Reports } from './reports/reports';

// // // // export const routes: Routes = [

// // // //   { path: '', component: Home },

// // // //   { path: 'payroll', component: Payroll },

// // // //   { path: 'reports', component: Reports }

// // // // ];


// // // import { Routes } from '@angular/router';
// // // import { Home } from './home/home';

// // // export const routes: Routes = [

// // //   { path: '', component: Home },

// // //   {
// // //     path: 'payroll',
// // //     loadComponent: () =>
// // //       import('./payroll/payroll').then(m => m.Payroll)
// // //   },

// // //   {
// // //     path: 'reports',
// // //     loadComponent: () =>
// // //       import('./reports/reports').then(m => m.Reports)
// // //   }

// // // ];
// // import { Routes } from '@angular/router';
// // import { Home } from './home/home';
// // import { Login } from './login/login';
// // import { authGuard } from './auth-guard';

// // export const routes: Routes = [

// //   { path: '', component: Home },

// //   { path: 'login', component: Login },

// //   {
// //     path: 'payroll',
// //     canActivate: [authGuard],
// //     loadComponent: () =>
// //       import('./payroll/payroll').then(m => m.Payroll)
// //   },

// //   {
// //     path: 'reports',
// //     loadComponent: () =>
// //       import('./reports/reports').then(m => m.Reports)
// //   }

// // ];
// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Login } from './login/login';
// import { authGuard } from './auth-guard';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'login', component: Login },

//   {
//     path: 'payroll',
//     canActivate: [authGuard],
//     loadComponent: () =>
//       import('./payroll/payroll').then(m => m.Payroll)
//   },

//   {
//     path: 'reports',
//     loadComponent: () =>
//       import('./reports/reports').then(m => m.Reports)
//   }

// ];
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { authGuard } from './auth-guard';
import { reportsResolver } from './reports-resolver';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'login', component: Login },

  {
    path: 'payroll',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./payroll/payroll').then(m => m.Payroll)
  },

  {
    path: 'reports',

    loadComponent: () =>
      import('./reports/reports').then(m => m.Reports),

    resolve: {
      reportData: reportsResolver
    }
  }

];