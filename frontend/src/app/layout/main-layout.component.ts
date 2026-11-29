import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService, User } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

/**
 * Layout principal do aplicativo.
 *
 * Contém o shell (sidebar + header) e um <router-outlet> onde as páginas
 * protegidas (home/dashboard, produtos, usuários) são renderizadas.
 *
 * As telas públicas (login, esqueci a senha, redefinir senha) NÃO usam
 * este layout: elas são renderizadas direto na raiz, em tela cheia.
 */
@Component({
    selector: 'app-main-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
    template: `
    <div class="app-container" [class.sidebar-collapsed]="sidebarCollapsed" [class.mobile-open]="mobileOpen">
      <!-- Mobile Overlay -->
      @if (mobileOpen) {
        <div class="mobile-overlay" (click)="mobileOpen = false"></div>
      }

      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="logo-area">
            <div class="logo-icon">
              <span class="material-symbols-rounded icon-filled">dashboard</span>
            </div>
            @if (!sidebarCollapsed) {
              <div class="logo-text">
                <span class="logo-name">Admin</span>
                <span class="logo-sub">Enterprise</span>
              </div>
            }
          </div>
          <button class="sidebar-toggle desktop-toggle" (click)="toggleSidebar()" [attr.title]="sidebarCollapsed ? 'Expandir' : 'Recolher'">
            <span class="material-symbols-rounded">{{ sidebarCollapsed ? 'chevron_right' : 'chevron_left' }}</span>
          </button>
        </div>

        <div class="nav-section-label" [class.hidden]="sidebarCollapsed">MENU</div>

        <nav class="nav-menu">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-item" [attr.title]="sidebarCollapsed ? 'Dashboard' : null">
            <span class="nav-icon-wrap"><span class="material-symbols-rounded">space_dashboard</span></span>
            @if (!sidebarCollapsed) { <span class="nav-label">Dashboard</span> }
          </a>
          <a routerLink="/products" routerLinkActive="active" class="nav-item" [attr.title]="sidebarCollapsed ? 'Produtos' : null">
            <span class="nav-icon-wrap"><span class="material-symbols-rounded">inventory_2</span></span>
            @if (!sidebarCollapsed) { <span class="nav-label">Produtos</span> }
          </a>
          <a routerLink="/users" routerLinkActive="active" class="nav-item" [attr.title]="sidebarCollapsed ? 'Usuários' : null">
            <span class="nav-icon-wrap"><span class="material-symbols-rounded">group</span></span>
            @if (!sidebarCollapsed) { <span class="nav-label">Usuários</span> }
          </a>
        </nav>

        <div class="sidebar-spacer"></div>

        <!-- Sidebar footer user profile -->
        <div class="sidebar-footer">
          <div class="sidebar-user">
            <div class="avatar avatar-md" [style.background]="getAvatarGradient()">{{ getInitials() }}</div>
            @if (!sidebarCollapsed) {
              <div class="user-info">
                <span class="user-name">{{ currentUser?.name || 'Admin' }}</span>
                <span class="user-role">{{ getRoleLabel(currentUser?.role) }}</span>
              </div>
              <button class="btn-ghost sidebar-logout" title="Sair" (click)="logout()">
                <span class="material-symbols-rounded">logout</span>
              </button>
            }
          </div>
        </div>
      </aside>

      <!-- Main Area -->
      <div class="main-area">
        <!-- Top Header -->
        <header class="top-header">
          <div class="header-left">
            <button class="mobile-toggle" (click)="mobileOpen = !mobileOpen">
              <span class="material-symbols-rounded">menu</span>
            </button>
            <div class="header-search">
              <span class="material-symbols-rounded search-icon">search</span>
              <input type="text" placeholder="Pesquisar..." class="search-input">
            </div>
          </div>
          <div class="header-right">
            <button class="header-icon-btn theme-toggle" [class.icon-sun]="!darkTheme" [class.icon-moon]="darkTheme" title="Alternar tema" (click)="toggleTheme()">
              <span class="material-symbols-rounded">{{ darkTheme ? 'dark_mode' : 'light_mode' }}</span>
            </button>
            <button class="header-icon-btn" title="Notificações">
              <span class="material-symbols-rounded">notifications</span>
              <span class="notification-dot"></span>
            </button>
            <button class="header-icon-btn" title="Configurações">
              <span class="material-symbols-rounded">settings</span>
            </button>
            <div class="header-divider"></div>
            <div class="header-profile">
              <div class="avatar avatar-sm" [style.background]="getAvatarGradient()">{{ getInitials() }}</div>
              <span class="header-profile-name">{{ currentUser?.name || 'Admin' }}</span>
            </div>
          </div>
        </header>

        <!-- Page Content -->
        <main class="main-content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
    styles: [],
})
export class MainLayoutComponent implements OnInit {
    title = 'Admin Dashboard';
    sidebarCollapsed = false;
    mobileOpen = false;
    darkTheme = false;

    private authService = inject(AuthService);
    private toast = inject(ToastService);
    private router = inject(Router);

    currentUser: User | null = null;

    ngOnInit(): void {
        this.authService.currentUser$.subscribe((user) => {
            this.currentUser = user;
        });
        this.initTheme();
    }

    // ── Theme persistence ──
    private initTheme(): void {
        const saved = localStorage.getItem('admin-dashboard-theme');
        const wantsDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.setDarkTheme(wantsDark);
    }

    toggleTheme(): void {
        this.setDarkTheme(!this.darkTheme);
        localStorage.setItem('admin-dashboard-theme', this.darkTheme ? 'dark' : 'light');
    }

    private setDarkTheme(active: boolean): void {
        this.darkTheme = active;
        if (active) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    }

    toggleSidebar(): void {
        this.sidebarCollapsed = !this.sidebarCollapsed;
    }

    logout(): void {
        this.authService.logout();
        this.toast.info('Você saiu do sistema', 'Logout');
        this.router.navigate(['/login']);
    }

    getInitials(): string {
        if (!this.currentUser?.name) return 'AD';
        return this.currentUser.name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();
    }

    getAvatarGradient(): string {
        const gradients = [
            'var(--gradient-primary)',
            'var(--gradient-secondary)',
            'var(--gradient-accent)',
            'var(--gradient-success)',
        ];
        const index = this.currentUser?.id || 0;
        return gradients[index % gradients.length];
    }

    getRoleLabel(role?: string): string {
        const labels: Record<string, string> = {
            admin: 'Administrador',
            manager: 'Gerente',
            user: 'Usuário',
        };
        return labels[role || ''] || role || 'Usuário';
    }
}
