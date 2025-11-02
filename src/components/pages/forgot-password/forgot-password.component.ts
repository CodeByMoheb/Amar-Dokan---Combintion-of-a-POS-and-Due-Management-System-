import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgotPasswordComponent {
  private fb: FormBuilder = inject(FormBuilder);

  forgotPasswordForm = this.fb.group({
    phone: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
  });

  onSubmit(): void {
    if (this.forgotPasswordForm.valid) {
      console.log('Forgot password form submitted:', this.forgotPasswordForm.value);
      // In a real app, call a service to send a reset link/code.
    }
  }
}