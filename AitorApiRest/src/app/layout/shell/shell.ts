import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar';
import { HomeComponent } from '../../pages/home/home';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HomeComponent],
  templateUrl: './shell.html',
})
export class ShellComponent {}