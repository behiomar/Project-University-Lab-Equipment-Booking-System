import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({ selector: 'app-login', standalone: true, imports: [FormsModule, RouterLink], templateUrl: './login.component.html', styleUrl: './login.css' })
export class LoginComponent {
  email = ''; password = ''; error = ''; loading = false;
  private readonly auth = inject(AuthService); private readonly router = inject(Router); private readonly route = inject(ActivatedRoute);
  login(): void {
    this.error = '';
    if (!this.email.trim() || !this.password) { this.error = 'Enter your email and password.'; return; }
    this.loading = true;
    this.auth.login({ email: this.email.trim(), password: this.password }).subscribe({
      next: response => { this.auth.saveSession(response); this.loading = false; const target = this.route.snapshot.queryParamMap.get('returnUrl') || '/profile'; void this.router.navigateByUrl(target); },
      error: (err: HttpErrorResponse) => { this.loading = false; this.error = err.error?.message || 'Unable to sign in. Check that the API is running.'; }
    });
  }
}
