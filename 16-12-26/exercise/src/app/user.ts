
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  // GET all users
  getUsers() {
    return this.http.get(this.apiUrl);
  }

  // GET user by ID
  getUserById(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // POST new user
  addUser(user: any) {
    return this.http.post(this.apiUrl, user);
  }

}
