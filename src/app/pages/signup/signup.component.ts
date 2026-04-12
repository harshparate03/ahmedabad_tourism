import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { passwordStrengthValidator } from '../../validators/password-strength.validator';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  private readonly fb = inject(FormBuilder);

  submitted = false;
  serverError: string | null = null;

  /** Signup uses custom password strength validator (uppercase, number, special). */
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{7,15}$/)]],
    address: ['', [Validators.required, Validators.minLength(6)]],
    password: ['', [Validators.required, Validators.minLength(8), passwordStrengthValidator()]],
    confirm: ['', [Validators.required]],
  });

  constructor(
    private readonly users: UserService,
    private readonly router: Router,
  ) {}

  submit(): void {
    this.submitted = true;
    this.serverError = null;
    const raw = this.form.getRawValue();
    if (raw.password !== raw.confirm) {
      this.serverError = 'Passwords do not match.';
      return;
    }
    if (this.form.invalid) return;

    const res = this.users.signup({
      name: raw.name!,
      email: raw.email!,
      password: raw.password!,
      phone: raw.phone!,
      address: raw.address!,
    });
    if (!res.ok) {
      this.serverError = res.message ?? 'Signup failed.';
      return;
    }
    void this.router.navigateByUrl('/admin');
  }
}
