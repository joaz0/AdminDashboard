import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
    selector: 'app-forgot-password',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
        <div class="login-page">
            <div class="login-container animate-in">
                <!-- Brand Header -->
                <div class="login-header">
                    <div class="logo">
                        <span class="material-symbols-rounded icon-filled">dashboard</span>
                        <div class="logo-text">
                            <span class="logo-name">Admin</span>
                            <span class="logo-sub">Enterprise</span>
                        </div>
                    </div>
                    <h1>Recuperar senha</h1>
                    <p class="text-muted">Digite seu email para receber instruções de recuperação</p>
                </div>

                <!-- Forgot Password Form -->
                <form [formGroup]="forgotForm" (ngSubmit)="onSubmit()" class="login-form">
                    <div class="form-group">
                        <label for="email" class="form-label">
                            <span class="material-symbols-rounded">email</span>
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            formControlName="email"
                            class="form-input"
                            placeholder="seu@email.com"
                            autocomplete="email"
                            [class.error]="emailField?.invalid && (emailField?.dirty || emailField?.touched)"
                        >
                        @if (emailField?.invalid && (emailField?.dirty || emailField?.touched)) {
                            <div class="form-error">
                                @if (emailField?.errors?.['required']) {
                                    <span>Email é obrigatório</span>
                                }
                                @if (emailField?.errors?.['email']) {
                                    <span>Email inválido</span>
                                }
                            </div>
                        }
                    </div>

                    @if (submitted && !loading) {
                        <div class="alert alert-success" role="alert">
                            <span class="material-symbols-rounded">check_circle</span>
                            <span>{{ successMessage }}</span>
                        </div>
                    }

                    @if (error && !loading) {
                        <div class="alert alert-error" role="alert">
                            <span class="material-symbols-rounded">error</span>
                            <span>{{ error }}</span>
                        </div>
                    }

                    <button
                        type="submit"
                        class="btn btn-primary btn-block btn-lg"
                        [disabled]="forgotForm.invalid || loading"
                    >
                        @if (loading) {
                            <span class="btn-spinner"></span>
                            <span>Enviando...</span>
                        } @else {
                            <span class="material-symbols-rounded">send</span>
                            <span>Enviar instruções</span>
                        }
                    </button>
                </form>

                <!-- Back to login -->
                <div class="login-footer">
                    <p>
                        <a routerLink="/login" class="back-link">
                            <span class="material-symbols-rounded">arrow_back</span>
                            Voltar para login
                        </a>
                    </p>
                    <p>© 2024 Admin Dashboard Enterprise Edition</p>
                </div>
            </div>

            <!-- Background decoration -->
            <div class="login-decoration">
                <div class="deco-circle deco-1"></div>
                <div class="deco-circle deco-2"></div>
                <div class="deco-circle deco-3"></div>
            </div>
        </div>
    `,
    styles: [],
})
export class ForgotPasswordComponent {
    forgotForm: FormGroup;
    loading = false;
    submitted = false;
    successMessage = '';
    error = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private toast: ToastService,
        private router: Router
    ) {
        this.forgotForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
        });
    }

    get emailField() {
        return this.forgotForm.get('email');
    }

    onSubmit(): void {
        if (this.forgotForm.invalid) {
            this.forgotForm.markAllAsTouched();
            return;
        }

        this.loading = true;
        this.error = '';
        this.submitted = false;

        const { email } = this.forgotForm.value;

        this.authService.forgotPassword(email).subscribe({
            next: (response) => {
                this.loading = false;
                if (response.success) {
                    this.submitted = true;
                    this.successMessage = response.message || 'Instruções enviadas para seu email.';
                    this.toast.success(this.successMessage);
                } else {
                    this.error = response.message || 'Erro ao solicitar recuperação';
                }
            },
            error: (err) => {
                this.loading = false;
                this.error = err.error?.message || 'Erro de conexão. Tente novamente.';
            },
        });
    }
}