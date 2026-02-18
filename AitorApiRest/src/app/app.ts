import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShellComponent } from "./layout/shell/shell";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
}
