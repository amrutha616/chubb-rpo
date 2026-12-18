import { Routes } from '@angular/router';

import { Layout } from './layout/layout';
import { Home } from './home/home';
import { Courses } from './courses/courses';
import { CourseList } from './course-list/course-list';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Profile } from './profile/profile';
import { Progress } from './progress/progress';

export const routes: Routes = [

  {
    path: '',
    component: Layout,

    children: [

      { path: '', component: Home },

      {
        path: 'courses',
        component: Courses,
        children: [
          { path: '', component: CourseList }
        ]
      },

      {
        path: 'dashboard',
        component: Dashboard,
        children: [
          { path: '', redirectTo: 'profile', pathMatch: 'full' },
          { path: 'profile', component: Profile },
          { path: 'progress', component: Progress }
        ]
      },

      { path: 'login', component: Login }

    ]
  }

];