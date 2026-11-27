import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, switchMap, throwError, filter, take } from 'rxjs';
import { environment } from '../../environments/environment';
import { ProductService, ApiResponse } from './product.service';

export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface LoginResponse {
    user: User;
    accessToken: string;
    refreshToken: string;
}

export interface RefreshTokenResponse {
    accessToken: string;
    refreshToken: string;
}

export interface ForgotPasswordResponse {
    message: string;
    devToken?: string; // Apenas em desenvolvimento
}

export interface ResetPasswordResponse {
    message: string;
}

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private readonly apiUrl = `${environment.apiUrl}/users`;
    private readonly ACCESS_TOKEN_KEY = 'auth_access_token';
    private readonly REFRESH_TOKEN_KEY = 'auth_refresh_token';
    private readonly USER_KEY = 'auth_user';

    private currentUserSubject = new BehaviorSubject<User | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();

    private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
    public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

    // Flag para evitar múltiplas tentativas de refresh simultâneas
    private isRefreshing = false;
    private refreshTokenSubject = new BehaviorSubject<string | null>(null);

    constructor(private http: HttpClient) {
        this.loadStoredAuth();
    }

    /**
     * Carrega tokens e usuário do localStorage na inicialização
     */
    private loadStoredAuth(): void {
        const accessToken = localStorage.getItem(this.ACCESS_TOKEN_KEY);
        const refreshToken = localStorage.getItem(this.REFRESH_TOKEN_KEY);
        const userStr = localStorage.getItem(this.USER_KEY);

        if (accessToken && refreshToken && userStr) {
            try {
                const user = JSON.parse(userStr);
                this.currentUserSubject.next(user);
                this.isAuthenticatedSubject.next(true);
            } catch {
                this.logout();
            }
        }
    }

    /**
     * Realiza login
     */
    login(email: string, password: string): Observable<ApiResponse<LoginResponse>> {
        return this.http.post<ApiResponse<LoginResponse>>(`${this.apiUrl}/login`, { email, password }).pipe(
            tap((response) => {
                if (response.success && response.data) {
                    this.setAuth(response.data.accessToken, response.data.refreshToken, response.data.user);
                }
            })
        );
    }

    /**
     * Armazena tokens e usuário
     */
    private setAuth(accessToken: string, refreshToken: string, user: User): void {
        localStorage.setItem(this.ACCESS_TOKEN_KEY, accessToken);
        localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
        localStorage.setItem(this.USER_KEY, JSON.stringify(user));
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
    }

    /**
     * Atualiza apenas o access token (após refresh)
     */
    updateAccessToken(accessToken: string): void {
        localStorage.setItem(this.ACCESS_TOKEN_KEY, accessToken);
    }

    /**
     * Atualiza ambos os tokens (após refresh com rotação)
     */
    updateTokens(accessToken: string, refreshToken: string): void {
        localStorage.setItem(this.ACCESS_TOKEN_KEY, accessToken);
        localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
    }

    /**
     * Refresh token - chamado pelo interceptor
     */
    refreshAccessToken(): Observable<string> {
        const refreshToken = this.getRefreshToken();

        if (!refreshToken) {
            return throwError(() => new Error('No refresh token available'));
        }

        return this.http.post<ApiResponse<RefreshTokenResponse>>(`${this.apiUrl}/refresh`, { refreshToken }).pipe(
            tap((response) => {
                if (response.success && response.data) {
                    this.updateTokens(response.data.accessToken, response.data.refreshToken);
                    this.refreshTokenSubject.next(response.data.accessToken);
                }
            }),
            catchError((err) => {
                this.logout();
                this.refreshTokenSubject.next(null);
                return throwError(() => err);
            }),
            switchMap(() => this.getAccessToken$())
        );
    }

    /**
     * Observable do access token atual
     */
    private getAccessToken$(): Observable<string> {
        return this.refreshTokenSubject.pipe(
            filter((token): token is string => token !== null),
            take(1)
        ) as Observable<string>;
    }

    /**
     * Remove dados de autenticação
     */
    logout(): void {
        const refreshToken = this.getRefreshToken();

        // Chama endpoint de logout (opcional - invalida refresh token no servidor)
        if (refreshToken) {
            this.http.post(`${this.apiUrl}/logout`, { refreshToken }).subscribe({
                next: () => {},
                error: () => {}, // Ignora erros no logout
            });
        }

        localStorage.removeItem(this.ACCESS_TOKEN_KEY);
        localStorage.removeItem(this.REFRESH_TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
        this.currentUserSubject.next(null);
        this.isAuthenticatedSubject.next(false);
    }

    /**
     * Retorna o access token atual
     */
    getAccessToken(): string | null {
        return localStorage.getItem(this.ACCESS_TOKEN_KEY);
    }

    /**
     * Retorna o refresh token atual
     */
    getRefreshToken(): string | null {
        return localStorage.getItem(this.REFRESH_TOKEN_KEY);
    }

    /**
     * Retorna o usuário atual
     */
    getCurrentUser(): User | null {
        return this.currentUserSubject.value;
    }

    /**
     * Verifica se está autenticado
     */
    isAuthenticated(): boolean {
        return this.isAuthenticatedSubject.value;
    }

    /**
     * Verifica se usuário tem role específica
     */
    hasRole(role: string): boolean {
        const user = this.getCurrentUser();
        return user?.role === role;
    }

    /**
     * Verifica se usuário é admin
     */
    isAdmin(): boolean {
        return this.hasRole('admin');
    }

    /**
     * Verifica se o token está prestes a expirar (útil para refresh proativo)
     * Retorna true se expira em menos de 5 minutos
     */
    isTokenExpiringSoon(): boolean {
        const token = this.getAccessToken();
        if (!token) return true;

        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const exp = payload.exp * 1000; // converte para ms
            const now = Date.now();
            return (exp - now) < 5 * 60 * 1000; // 5 minutos
        } catch {
            return true;
        }
    }

    /**
     * Solicita reset de senha (forgot password)
     */
    forgotPassword(email: string): Observable<ApiResponse<ForgotPasswordResponse>> {
        return this.http.post<ApiResponse<ForgotPasswordResponse>>(`${this.apiUrl}/forgot-password`, { email });
    }

    /**
     * Reseta senha com token
     */
    resetPassword(token: string, password: string, confirmPassword: string): Observable<ApiResponse<ResetPasswordResponse>> {
        return this.http.post<ApiResponse<ResetPasswordResponse>>(`${this.apiUrl}/reset-password`, {
            token,
            password,
            confirmPassword,
        });
    }
}