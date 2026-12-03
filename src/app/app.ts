import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  // The skip link's href="#main" would resolve against <base href="/"> and
  // trigger a route change, so we move focus to <main> ourselves instead.
  skipToMain(event: Event, target: HTMLElement) {
    event.preventDefault();
    target.focus();
  }
}
