import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecipeService } from '../../services/recipe-service';
import { Recipe } from '../../models/recipe-model';
import { RecipeCardComponent } from '../../shared/cards/recipe-card/recipe-card';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [CommonModule, RecipeCardComponent],
  templateUrl: './recipes.html',
})
export class RecipesComponent implements OnInit {
  recipe0: Recipe | null = null;
  recipe1: Recipe | null = null;
  recipe2: Recipe | null = null;
  recipe3: Recipe | null = null;
  private recipeService = inject(RecipeService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.recipeService.getRecipes().subscribe({
      next: (res) => {
        this.recipe0 = res.recipes[0];
        this.recipe1 = res.recipes[1];
        this.recipe2 = res.recipes[2];
        this.recipe3 = res.recipes[3];
        this.cdr.detectChanges();
      }
    });
  }
}