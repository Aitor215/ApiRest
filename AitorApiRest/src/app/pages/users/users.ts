import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user-model';
import { UserCardComponent } from '../../shared/cards/user-card/user-card';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, UserCardComponent],
  templateUrl: './users.html',
})
export class UsersComponent implements OnInit {
  user0: User | null = null;
  user1: User | null = null;
  user2: User | null = null;
  user3: User | null = null;
  private userService = inject(UserService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (res) => {
        this.user0 = res.users[0];
        this.user1 = res.users[1];
        this.user2 = res.users[2];
        this.user3 = res.users[3];
        this.cdr.detectChanges();
      }
    });
  }
}