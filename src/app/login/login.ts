import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);
  error = signal(false);

  // Demo only: any non-empty values "work". No real authentication.
  signIn(email: string, password: string) {
    if (email && password) {
      this.error.set(false);
      this.router.navigateByUrl('/accounts');
    } else {
      this.error.set(true);
    }
  }
}
