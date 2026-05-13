import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    if (this.auth.getAccessToken() && !this.auth.isAuthenticated()) {
      this.auth.loadCurrentUser().subscribe({ error: () => this.auth.logout() });
    }
  }
}
