import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';

import { MessageModal } from '../../components/message-modal/message-modal';
import { GitHubUser } from '../../models/github-user.model';
import { GithubProfileService } from '../../services/github-profile';

@Component({
  selector: 'app-quien-soy',
  imports: [DatePipe, MessageModal],
  templateUrl: './quien-soy.html',
  styleUrl: './quien-soy.css',
})
export class QuienSoy {
  private readonly github = inject(GithubProfileService);

  readonly loading = signal(true);
  readonly user = signal<GitHubUser | null>(null);
  readonly modalOpen = signal(false);
  readonly modalTitle = signal('Error');
  readonly modalBody = signal('');

  constructor() {
    this.github.getStudentProfile().subscribe({
      next: (profile) => {
        this.user.set(profile);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.modalBody.set(
          'No se pudo cargar el perfil de GitHub. Revisá el usuario en environment o tu conexión.',
        );
        this.modalOpen.set(true);
      },
    });
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }
}
