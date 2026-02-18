import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RecipeResponse } from '../models/recipe-model';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private http = inject(HttpClient);

  getRecipes() {
    return this.http.get<RecipeResponse>('https://dummyjson.com/recipes');
  }
}