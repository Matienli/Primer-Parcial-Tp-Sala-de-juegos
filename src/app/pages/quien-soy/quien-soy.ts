import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';

import { GitHubUser } from '../../models/github-user.model';
import { GithubProfileService } from '../../services/github-profile';

@Component({
  selector: 'app-quien-soy',
  imports: [DatePipe],
  templateUrl: './quien-soy.html',
  styleUrl: './quien-soy.css',
})
export class QuienSoy {
  private readonly github = inject(GithubProfileService);

  readonly loading = signal(true);
  readonly user = signal<GitHubUser | null>(null);
  readonly error = signal<string | null>(null);

  constructor() {
    this.github.getStudentProfile().subscribe({
      next: (profile) => {
        this.user.set(profile);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el perfil de GitHub. Revisá el usuario en environment o tu conexión.');
        this.loading.set(false);
      },
    });
  }
}
