import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);

  submitted = false;

  /** Reactive login form — required + email + minimum password length. */
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  serverError: string | null = null;

  constructor(
    private readonly users: UserService,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
  ) {}

  submit(): void {
    this.submitted = true;
    this.serverError = null;
    if (this.form.invalid) return;
    const { email, password } = this.form.getRawValue();
    const res = this.users.login(email!, password!);
    if (!res.ok) {
      this.serverError = res.message ?? 'Login failed.';
      return;
    }
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/admin';
    void this.router.navigateByUrl(returnUrl);
  }
}
