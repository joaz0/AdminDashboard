import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
    selector: 'app-login',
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
                    <h1>Entrar no sistema</h1>
                    <p class="text-muted">Digite suas credenciais para acessar o painel</p>
                </div>

                <!-- Login Form -->
                <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="login-form">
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

                    <div class="form-group">
                        <label for="password" class="form-label">
                            <span class="material-symbols-rounded">lock</span>
                            Senha
                        </label>
                        <div class="password-wrapper">
                            <input
                                [type]="showPassword ? 'text' : 'password'"
                                id="password"
                                formControlName="password"
                                class="form-input"
                                placeholder="••••••••"
                                autocomplete="current-password"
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

                    <div class="form-options">
                        <label class="checkbox-wrapper">
                            <input type="checkbox" formControlName="rememberMe">
                            <span class="checkmark"></span>
                            <span>Lembrar-me</span>
                        </label>
                        <a routerLink="/forgot-password" class="forgot-password">Esqueci a senha</a>
                    </div>

                    @if (loginError) {
                        <div class="alert alert-error" role="alert">
                            <span class="material-symbols-rounded">error</span>
                            <span>{{ loginError }}</span>
                        </div>
                    }

                    <button
                        type="submit"
                        class="btn btn-primary btn-block btn-lg"
                        [disabled]="loginForm.invalid || loading"
                    >
                        @if (loading) {
                            <span class="btn-spinner"></span>
                            <span>Entrando...</span>
                        } @else {
                            <span class="material-symbols-rounded">login</span>
                            <span>Entrar</span>
                        }
                    </button>
                </form>

                <!-- Demo Credentials -->
                <div class="demo-credentials">
                    <p class="demo-title">Credenciais de demonstração:</p>
                    <div class="demo-user" (click)="fillCredentials('admin@empresa.com', '123456')">
                        <span class="material-symbols-rounded">admin_panel_settings</span>
                        <span>admin&#64;empresa.com / 123456</span>
                    </div>
                    <div class="demo-user" (click)="fillCredentials('joao@empresa.com', '123456')">
                        <span class="material-symbols-rounded">person</span>
                        <span>joao&#64;empresa.com / 123456</span>
                    </div>
                </div>

                <!-- Footer -->
                <div class="login-footer">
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
export class LoginComponent implements OnInit {
    loginForm: FormGroup;
    loading = false;
    loginError = '';
    showPassword = false;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private toast: ToastService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            rememberMe: [false],
        });
    }

    ngOnInit(): void {
        // Se já logado, redireciona para dashboard
        if (this.authService.isAuthenticated()) {
            this.router.navigate(['/']);
        }
    }

    get emailField() {
        return this.loginForm.get('email');
    }

    get passwordField() {
        return this.loginForm.get('password');
    }

    togglePassword(): void {
        this.showPassword = !this.showPassword;
    }

    fillCredentials(email: string, password: string): void {
        this.loginForm.patchValue({ email, password });
        this.loginError = '';
    }

    onSubmit(): void {
        if (this.loginForm.invalid) {
            this.loginForm.markAllAsTouched();
            return;
        }

        this.loading = true;
        this.loginError = '';

        const { email, password } = this.loginForm.value;

        this.authService.login(email, password).subscribe({
            next: (response) => {
                this.loading = false;
                if (response.success) {
                    this.toast.success('Bem-vindo!', 'Login realizado com sucesso');
                    // Redireciona para URL salva ou dashboard
                    const redirectUrl = localStorage.getItem('redirectUrl') || '/';
                    localStorage.removeItem('redirectUrl');
                    this.router.navigateByUrl(redirectUrl);
                } else {
                    this.loginError = response.message || 'Erro ao fazer login';
                }
            },
            error: (err) => {
                this.loading = false;
                this.loginError = err.error?.message || 'Erro de conexão. Tente novamente.';
            },
        });
    }
}