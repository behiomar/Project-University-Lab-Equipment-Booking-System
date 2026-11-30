import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({ selector: 'app-profile', standalone: true, imports: [RouterLink], templateUrl: './profile.component.html', styleUrl: './profile.css' })
export class ProfileComponent {
  readonly user = inject(AuthService).getUser();
}
