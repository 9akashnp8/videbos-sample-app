import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  currentUser = this.auth.currentUser;

  constructor(private auth: AuthService) {}

  logout(): void {
    this.auth.logout();
  }

  get userInitials(): string {
    const user = this.currentUser();
    if (!user) return '?';
    return (user.first_name[0] ?? user.email[0]).toUpperCase();
  }
}
