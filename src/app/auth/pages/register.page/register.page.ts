import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@shared/utils/formUtils';
import { AuthService, RegisterInterface } from '@/auth/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register.page',
  imports: [ReactiveFormsModule],
  templateUrl: './register.page.html',
})
export class RegisterPage {
  fb = inject(FormBuilder);
  formUtils = FormUtils;
  hasError = signal(false);
  authService = inject(AuthService);
  router = inject(Router);

  registerForm: FormGroup = this.fb.group(
    {
      fullName: ['', [Validators.required, Validators.pattern(this.formUtils.namePattern)]],
      email: [
        '',
        [Validators.required, Validators.email, Validators.pattern(this.formUtils.emailPattern)],
      ],
      password: ['', [Validators.required, Validators.minLength(6)]],
      repeatPassword: ['', [Validators.required, Validators.minLength(6)]],
    },
    {
      validators: [this.formUtils.AreFieldsEqual('password', 'repeatPassword')],
    }
  );

  onSubmit() {
    if (this.registerForm.invalid) {
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000);
      return;
    }

    const params: RegisterInterface = {
      email: this.registerForm.controls['email'].value,
      password: this.registerForm.controls['password'].value,
      fullName: this.registerForm.controls['fullName'].value,
    };
    this.authService.register(params).subscribe((isAuthenticated) => {
      if (isAuthenticated) {
        this.router.navigateByUrl('/auth/login');
        return;
      }
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 3000);
    });
  }
}
