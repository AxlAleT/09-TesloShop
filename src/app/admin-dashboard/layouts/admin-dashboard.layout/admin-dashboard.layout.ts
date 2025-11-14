import { AuthService } from '@/auth/services/auth.service';
import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard.layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-dashboard.layout.html',
})
export class AdminDashboardLayout {
  authService = inject(AuthService);
  user = computed(() => this.authService.user());
  router = inject(Router);

  onLogout() {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }
}
