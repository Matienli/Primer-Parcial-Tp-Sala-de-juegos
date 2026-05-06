import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  readonly modalOpen = signal(false);
  readonly modalTitle = signal('');
  readonly modalBody = signal('');

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.openModal('Formulario incompleto', 'Revisá el correo y la contraseña (mínimo 6 caracteres).');
      return;
    }
    this.openModal(
      'Login (sprint 1)',
      'Todavía no hay backend: en el próximo sprint conectamos Supabase o Firebase para autenticación real.',
    );
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  private openModal(title: string, body: string): void {
    this.modalTitle.set(title);
    this.modalBody.set(body);
    this.modalOpen.set(true);
  }
}
