import { AuthService } from '@/auth/services/auth.service';
import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'store-front-navbar',
  imports: [RouterLink],
  templateUrl: './store-front-navbar.html',
})
export class StoreFrontNavbar {
  authService = inject(AuthService);
}
