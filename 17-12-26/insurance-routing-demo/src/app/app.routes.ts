
import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Policies } from './components/policies/policies';
import { PolicyDetails } from './components/policy-details/policy-details';
import { About } from './components/about/about';
import { PageNotFound } from './components/page-not-found/page-not-found';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    component: Home
  },

  {
    path: 'policies',
    component: Policies
  },

  {
    path: 'policy-details/:id',
    component: PolicyDetails
  },

  {
    path: 'about',
    component: About
  },

  {
    path: '**',
    component: PageNotFound
  }

];
