
import { Component } from '@angular/core';
import { PostManagement } from './post-management/post-management';

@Component({
  selector: 'app-root',
  imports: [PostManagement],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
