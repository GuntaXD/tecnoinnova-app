import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseAuthService } from '../../../core/services/supabase-auth.service';

@Component({
  selector: 'app-create-empleado',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-empleado.html',
  styleUrl: './create-empleado.scss',
})
export class CreateEmpleado {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(SupabaseAuthService);

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly successMessage = signal('');

  protected readonly empleadoForm = this.fb.nonNullable.group({
    nombreCompleto: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rol: ['', [Validators.required, Validators.minLength(2)]],
    zonaGeografica: ['', [Validators.required, Validators.minLength(2)]],
  });

  protected async onSubmit(): Promise<void> {
    if (this.empleadoForm.invalid || this.loading()) {
      this.empleadoForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const { nombreCompleto, email, password, rol, zonaGeografica } = this.empleadoForm.getRawValue();
    const { userId, error } = await this.authService.createEmpleado({
      nombreCompleto,
      email,
      password,
      rol,
      zonaGeografica,
    });

    this.loading.set(false);

    if (error) {
      this.errorMessage.set(error.message);
      return;
    }

    this.successMessage.set(
      userId
        ? `Empleado creado correctamente. user_id asignado: ${userId}. Correo usado en Supabase: ${email}`
        : 'Empleado creado correctamente. El user_id no fue retornado en la respuesta.'
    );

    this.empleadoForm.reset({
      nombreCompleto: '',
      email: '',
      password: '',
      rol: '',
      zonaGeografica: '',
    });
  }
}
