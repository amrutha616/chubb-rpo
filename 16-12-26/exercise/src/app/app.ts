
import { Component, inject } from '@angular/core';
import { UserService } from './user';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private userService = inject(UserService);

  // GET request
  getUsers() {
    this.userService.getUsers().subscribe(response => {
      console.log('All Users:', response);
    });
  }

  // GET request by ID
  getUserById() {
    this.userService.getUserById(1).subscribe(response => {
      console.log('Single User:', response);
    });
  }

  // POST request
  addUser() {

    const user = {
      name: 'Amrutha',
      username: 'amrutha',
      email: 'amrutha@example.com'
    };

    this.userService.addUser(user).subscribe(response => {
      console.log('New User:', response);
    });

  }

}
