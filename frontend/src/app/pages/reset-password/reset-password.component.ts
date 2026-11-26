import { Component, OnInit } from '@angular/core';
import { CommonModule, ActivatedRoute } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
    selector: 'app-reset-password',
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
                    <h1>Redefinir senha</h1>
                    <p class="text-muted">Digite sua nova senha abaixo</p>
                </div>

                <!-- Reset Password Form -->
                @if (!tokenValid) {
                    <div class="alert alert-error" role="alert">
                        <span class="material-symbols-rounded">error</span>
                        <span>Token inválido ou expirado. <a routerLink="/forgot-password">Solicite novo link</a>.</span>
                    </div>
                } @else {
                    <form [formGroup]="resetForm" (ngSubmit)="onSubmit()" class="login-form">
                        <div class="form-group">
                            <label for="password" class="form-label">
                                <span class="material-symbols-rounded">lock</span>
                                Nova senha
                            </label>
                            <div class="password-wrapper">
                                <input
                                    [type]="showPassword ? 'text' : 'password'"
                                    id="password"
                                    formControlName="password"
                                    class="form-input"
                                    placeholder="••••••••"
                                    autocomplete="new-password"
                                    [class.error]="passwordField?.invalid && (passwordField?.dirty || passwordField?.touched)"
                                >
                                <button
                                    type="button"
                                    class="password-toggle"
                                    (click)="togglePassword()"
                                    [attr.aria-label]="showPassword ? 'Ocultar senha' : 'Mostrar senha'"
                                >
                                    <span class="material-symbols-rounded">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
                                </button>
                            </div>
                            @if (passwordField?.invalid && (passwordField?.dirty || passwordField?.touched)) {
                                <div class="form-error">
                                    @if (passwordField?.errors?.['required']) {
                                        <span>Senha é obrigatória</span>
                                    }
                                    @if (passwordField?.errors?.['minlength']) {
                                        <span>Senha deve ter pelo menos 6 caracteres</span>
                                    }
                                </div>
                            }
                        </div>

                        <div class="form-group">
                            <label for="confirmPassword" class="form-label">
                                <span class="material-symbols-rounded">lock</span>
                                Confirmar nova senha
                            </label>
                            <div class="password-wrapper">
                                <input
                                    [type]="showConfirmPassword ? 'text' : 'password'"
                                    id="confirmPassword"
                                    formControlName="confirmPassword"
                                    class="form-input"
                                    placeholder="••••••••"
                                    autocomplete="new-password"
                                    [class.error]="confirmPasswordField?.invalid && (confirmPasswordField?.dirty || confirmPasswordField?.touched)"
                                >
                                <button
                                    type="button"
                                    class="password-toggle"
                                    (click)="toggleConfirmPassword()"
                                    [attr.aria-label]="showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'"
                                >
                                    <span class="material-symbols-rounded">{{ showConfirmPassword ? 'visibility_off' : 'visibility' }}</span>
                                </button>
                            </div>
                            @if (confirmPasswordField?.invalid && (confirmPasswordField?.dirty || confirmPasswordField?.touched)) {
                                <div class="form-error">
                                    @if (confirmPasswordField?.errors?.['required']) {
                                        <span>Confirmação é obrigatória</span>
                                    }
                                </div>
                            }
                            @if (resetForm.hasError('passwordMismatch') && confirmPasswordField?.touched) {
                                <div class="form-error">
                                    <span>As senhas não conferem</span>
                                </div>
                            }
                        </div>

                        @if (error && !loading) {
                            <div class="alert alert-error" role="alert">
                                <span class="material-symbols-rounded">error</span>
                                <span>{{ error }}</span>
                            </div>
                        }

                        <button
                            type="submit"
                            class="btn btn-primary btn-block btn-lg"
                            [disabled]="resetForm.invalid || loading"
                        >
                            @if (loading) {
                                <span class="btn-spinner"></span>
                                <span>Redefinindo...</span>
                            } @else {
                                <span class="material-symbols-rounded">key</span>
                                <span>Redefinir senha</span>
                            }
                        </button>
                    </form>
                }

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
export class ResetPasswordComponent implements OnInit {
    resetForm: FormGroup;
    loading = false;
    error = '';
    token = '';
    tokenValid = false;
    showPassword = false;
    showConfirmPassword = false;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private toast: ToastService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.resetForm = this.fb.group({
            password: ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', [Validators.required]],
        }, { validators: this.passwordMatchValidator });
    }

    ngOnInit(): void {
        // Pega token da query string
        this.token = this.route.snapshot.queryParamMap.get('token') || '';

        if (!this.token) {
            this.tokenValid = false;
            this.error = 'Token não fornecido';
            return;
        }

        this.tokenValid = true;
    }

    // Validador personalizado para conferir se as senhas batem
    passwordMatchValidator(form: FormGroup) {
        const password = form.get('password');
        const confirmPassword = form.get('confirmPassword');

        if (password && confirmPassword && password.value !== confirmPassword.value) {
            confirmPassword.setErrors({ ...confirmPassword.errors, passwordMismatch: true });
            return { passwordMismatch: true };
        }

        return null;
    }

    get passwordField() {
        return this.resetForm.get('password');
    }

    get confirmPasswordField() {
        return this.resetForm.get('confirmPassword');
    }

    togglePassword(): void {
        this.showPassword = !this.showPassword;
    }

    toggleConfirmPassword(): void {
        this.showConfirmPassword = !this.showConfirmPassword;
    }

    onSubmit(): void {
        if (this.resetForm.invalid || !this.token) {
            this.resetForm.markAllAsTouched();
            return;
        }

        this.loading = true;
        this.error = '';

        const { password, confirmPassword } = this.resetForm.value;

        this.authService.resetPassword(this.token, password, confirmPassword).subscribe({
            next: (response) => {
                this.loading = false;
                if (response.success) {
                    this.toast.success('Senha alterada com sucesso!', 'Sucesso');
                    this.router.navigate(['/login']);
                } else {
                    this.error = response.message || 'Erro ao redefinir senha';
                }
            },
            error: (err) => {
                this.loading = false;
                this.error = err.error?.message || 'Erro de conexão. Tente novamente.';
            },
        });
    }
}