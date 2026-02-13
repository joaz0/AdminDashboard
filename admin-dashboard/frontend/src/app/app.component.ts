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
  styles: [`
    /* ── App Container ── */
    .app-container {
      display: flex;
      min-height: 100vh;
      transition: all var(--transition-slow);
    }

    /* ── Sidebar ── */
    .sidebar {
      width: var(--sidebar-width);
      background: var(--gradient-sidebar);
      color: white;
      position: fixed;
      height: 100vh;
      overflow-y: auto;
      overflow-x: hidden;
      z-index: 100;
      display: flex;
      flex-direction: column;
      transition: width var(--transition-slow);
      border-right: 1px solid rgba(255,255,255,0.05);
    }

    .sidebar::-webkit-scrollbar { width: 0; }

    .sidebar-collapsed .sidebar {
      width: var(--sidebar-collapsed);
    }

    /* ── Sidebar Header ── */
    .sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem 1rem;
      margin-bottom: 0.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }

    .logo-area {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      overflow: hidden;
    }

    .logo-icon {
      width: 42px;
      height: 42px;
      border-radius: var(--radius-lg);
      background: var(--gradient-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.35);
      flex-shrink: 0;
    }

    .logo-icon .material-symbols-rounded {
      font-size: 1.4rem;
      color: white;
    }

    .logo-text {
      display: flex;
      flex-direction: column;
      white-space: nowrap;
    }

    .logo-name {
      font-family: 'Outfit', sans-serif;
      font-size: 1.25rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.2;
    }

    .logo-sub {
      font-size: 0.6875rem;
      color: rgba(255,255,255,0.4);
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.12em;
    }

    .sidebar-toggle {
      width: 32px;
      height: 32px;
      border: none;
      border-radius: var(--radius);
      background: rgba(255,255,255,0.06);
      color: rgba(255,255,255,0.5);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all var(--transition);
      flex-shrink: 0;
    }

    .sidebar-toggle:hover {
      background: rgba(255,255,255,0.12);
      color: white;
    }

    .sidebar-toggle .material-symbols-rounded {
      font-size: 1.1rem;
    }

    .sidebar-collapsed .sidebar-toggle {
      margin: 0 auto;
    }

    .sidebar-collapsed .sidebar-header {
      flex-direction: column;
      gap: 0.5rem;
    }

    /* ── Nav Section ── */
    .nav-section-label {
      font-size: 0.625rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: rgba(255,255,255,0.25);
      padding: 0.75rem 1.5rem 0.375rem;
      transition: opacity var(--transition);
    }

    .nav-section-label.hidden {
      opacity: 0;
      height: 0;
      padding: 0;
      overflow: hidden;
    }

    .nav-menu {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding: 0 0.75rem;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.875rem;
      padding: 0.75rem;
      color: rgba(255,255,255,0.55);
      border-radius: var(--radius-lg);
      transition: all var(--transition);
      text-decoration: none;
      position: relative;
      overflow: hidden;
    }

    .sidebar-collapsed .nav-item {
      justify-content: center;
      padding: 0.75rem;
    }

    .nav-item::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      opacity: 0;
      transition: opacity var(--transition);
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.08));
    }

    .nav-item:hover {
      color: white;
    }

    .nav-item:hover::before {
      opacity: 1;
    }

    .nav-item.active {
      color: white;
      background: var(--gradient-primary);
      box-shadow: 0 4px 16px rgba(99, 102, 241, 0.35);
    }

    .nav-item.active::before {
      display: none;
    }

    .nav-icon-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      flex-shrink: 0;
      position: relative;
      z-index: 1;
    }

    .nav-icon-wrap .material-symbols-rounded {
      font-size: 1.3rem;
    }

    .nav-label {
      font-size: 0.875rem;
      font-weight: 500;
      white-space: nowrap;
      position: relative;
      z-index: 1;
    }

    /* ── Sidebar Footer ── */
    .sidebar-spacer {
      flex: 1;
    }

    .sidebar-footer {
      padding: 1rem 0.75rem;
      border-top: 1px solid rgba(255,255,255,0.06);
    }

    .sidebar-user {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem;
      border-radius: var(--radius-lg);
      transition: background var(--transition);
    }

    .sidebar-collapsed .sidebar-user {
      justify-content: center;
    }

    .user-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
      overflow: hidden;
    }

    .user-name {
      font-size: 0.8125rem;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-role {
      font-size: 0.6875rem;
      color: rgba(255,255,255,0.4);
    }

    .sidebar-logout {
      color: rgba(255,255,255,0.4) !important;
      padding: 0.35rem !important;
    }

    .sidebar-logout:hover {
      color: white !important;
    }

    .sidebar-logout .material-symbols-rounded {
      font-size: 1.1rem;
    }

    /* ── Main Area ── */
    .main-area {
      flex: 1;
      margin-left: var(--sidebar-width);
      transition: margin-left var(--transition-slow);
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .sidebar-collapsed .main-area {
      margin-left: var(--sidebar-collapsed);
    }

    /* ── Top Header ── */
    .top-header {
      height: var(--header-height);
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(0,0,0,0.05);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      position: sticky;
      top: 0;
      z-index: 50;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .mobile-toggle {
      display: none;
      width: 40px;
      height: 40px;
      border: none;
      background: transparent;
      color: var(--gray-700);
      cursor: pointer;
      border-radius: var(--radius);
      align-items: center;
      justify-content: center;
      transition: all var(--transition);
    }

    .mobile-toggle:hover {
      background: var(--gray-100);
    }

    .header-search {
      position: relative;
      width: 280px;
    }

    .search-icon {
      position: absolute;
      left: 0.75rem;
      top: 50%;
      transform: translateY(-50%);
      font-size: 1.2rem;
      color: var(--gray-400);
    }

    .search-input {
      width: 100%;
      padding: 0.55rem 1rem 0.55rem 2.5rem;
      border: 1.5px solid var(--gray-200);
      border-radius: var(--radius-full);
      font-size: 0.8125rem;
      font-family: inherit;
      color: var(--dark);
      background: var(--gray-100);
      outline: none;
      transition: all var(--transition);
    }

    .search-input::placeholder {
      color: var(--gray-400);
    }

    .search-input:focus {
      background: var(--surface);
      border-color: var(--primary-light);
      box-shadow: 0 0 0 3px var(--primary-glow);
      width: 340px;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .header-icon-btn {
      width: 40px;
      height: 40px;
      border: none;
      background: transparent;
      color: var(--gray-500);
      cursor: pointer;
      border-radius: var(--radius);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all var(--transition);
      position: relative;
    }

    .header-icon-btn:hover {
      background: var(--gray-100);
      color: var(--dark);
    }

    .header-icon-btn .material-symbols-rounded {
      font-size: 1.3rem;
    }

    .notification-dot {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 8px;
      height: 8px;
      border-radius: var(--radius-full);
      background: var(--danger);
      border: 2px solid white;
    }

    .header-divider {
      width: 1px;
      height: 28px;
      background: var(--gray-200);
      margin: 0 0.5rem;
    }

    .header-profile {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      padding: 0.35rem 0.75rem 0.35rem 0.35rem;
      border-radius: var(--radius-full);
      cursor: pointer;
      transition: background var(--transition);
    }

    .header-profile:hover {
      background: var(--gray-100);
    }

    .header-profile-name {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--gray-700);
    }

    /* ── Main Content ── */
    .main-content {
      flex: 1;
      padding: 1.75rem 2rem 2rem;
      background: var(--bg-primary);
      background-image: var(--gradient-mesh);
      animation: fadeInUp 0.4s var(--ease-out-expo);
    }

    /* ── Mobile ── */
    .mobile-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.5);
      backdrop-filter: blur(4px);
      z-index: 99;
      animation: overlayFadeIn 0.2s ease;
    }

    @media (max-width: 1024px) {
      .desktop-toggle { display: none; }
      .mobile-toggle { display: flex; }

      .sidebar {
        transform: translateX(-100%);
      }

      .mobile-open .sidebar {
        transform: translateX(0);
        box-shadow: 20px 0 60px rgba(0,0,0,0.3);
      }

      .mobile-open .mobile-overlay {
        display: block;
      }

      .main-area {
        margin-left: 0 !important;
      }

      .top-header {
        padding: 0 1rem;
      }

      .main-content {
        padding: 1.25rem 1rem;
      }

      .header-search {
        width: 160px;
      }

      .search-input:focus {
        width: 200px;
      }

      .header-profile-name {
        display: none;
      }
    }

    @media (max-width: 640px) {
      .header-search { display: none; }
    }
  `],
})
export class AppComponent {
  title = 'Admin Dashboard';
  sidebarCollapsed = false;
  mobileOpen = false;

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
