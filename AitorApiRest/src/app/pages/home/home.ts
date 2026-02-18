import { Component } from '@angular/core';
import { RecipesComponent } from '../recipes/recipes';
import { UsersComponent } from '../users/users';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RecipesComponent, UsersComponent],
  templateUrl: './home.html',
})
export class HomeComponent {
}