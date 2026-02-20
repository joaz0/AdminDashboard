import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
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
            <div class="avatar avatar-md" style="background: var(--gradient-primary);">AD</div>
            @if (!sidebarCollapsed) {
              <div class="user-info">
                <span class="user-name">Admin Master</span>
                <span class="user-role">Administrador</span>
              </div>
              <button class="btn-ghost sidebar-logout" title="Sair">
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
            <button class="header-icon-btn" title="Notificações">
              <span class="material-symbols-rounded">notifications</span>
              <span class="notification-dot"></span>
            </button>
            <button class="header-icon-btn" title="Configurações">
              <span class="material-symbols-rounded">settings</span>
            </button>
            <div class="header-divider"></div>
            <div class="header-profile">
              <div class="avatar avatar-sm" style="background: var(--gradient-primary);">AD</div>
              <span class="header-profile-name">Admin</span>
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
export class AppComponent {
  title = 'Admin Dashboard';
  sidebarCollapsed = false;
  mobileOpen = false;

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
