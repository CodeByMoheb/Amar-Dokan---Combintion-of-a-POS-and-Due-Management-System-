import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
  private fb: FormBuilder = inject(FormBuilder);
  private router = inject(Router);

  registerForm = this.fb.group({
    shopName: ['', Validators.required],
    ownerName: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit(): void {
    if (this.registerForm.valid) {
      console.log('Register form submitted:', this.registerForm.value);
      // In a real app, call authService.register() here.
      // For this demo, we'll navigate to the login page.
      this.router.navigate(['/auth/login']);
    }
  }
}