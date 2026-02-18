import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserResponse } from '../models/user-model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);

  getUsers() {
    return this.http.get<UserResponse>('https://dummyjson.com/users');
  }
}