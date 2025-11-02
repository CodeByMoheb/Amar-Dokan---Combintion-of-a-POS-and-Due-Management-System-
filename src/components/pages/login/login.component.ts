import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  // fix: Explicitly type injected services to aid type inference.
  private fb: FormBuilder = inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  onSubmit(): void {
    if (this.loginForm.valid) {
      console.log('Login form submitted:', this.loginForm.value);
      // In a real app, call authService.login() here.
      // For this demo, we'll navigate to the business owner app.
      this.router.navigate(['/app']);
    }
  }

  loginWithGoogle(): void {
    console.log('Login with Google clicked');
    // In a real app, call authService.googleLogin() here.
    // This would trigger the Google One Tap UI.
    this.router.navigate(['/app']);
  }
}
