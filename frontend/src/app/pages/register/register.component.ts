import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({ selector: 'app-register', standalone: true, imports: [FormsModule, RouterLink], templateUrl: './register.component.html', styleUrl: './register.component.css' })
export class RegisterComponent {
  name = ''; email = ''; password = ''; error = ''; success = ''; loading = false;
  private readonly auth = inject(AuthService); private readonly router = inject(Router);
  register(): void {
    this.error = ''; this.success = '';
    if (this.name.trim().length < 2) { this.error = 'Name must contain at least 2 characters.'; return; }
    if (this.password.length < 8) { this.error = 'Password must contain at least 8 characters.'; return; }
    this.loading = true;
    this.auth.register({ name: this.name.trim(), email: this.email.trim(), password: this.password }).subscribe({
      next: () => { this.loading = false; this.success = 'Account created. You can now sign in.'; setTimeout(() => void this.router.navigate(['/login']), 900); },
      error: (err: HttpErrorResponse) => { this.loading = false; this.error = err.error?.message || 'Registration failed. Please try again.'; }
    });
  }
}
