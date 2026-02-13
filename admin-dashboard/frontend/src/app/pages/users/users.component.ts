import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="users-page">
      <header class="page-header animate-in">
        <div class="page-title-area">
          <h1>Usuários</h1>
          <p class="text-muted">Gerencie os usuários do sistema</p>
        </div>
        <button class="btn btn-primary">
          <span class="material-symbols-rounded">person_add</span>
          Novo Usuário
        </button>
      </header>

      <!-- Search & Filter Bar -->
      <div class="filter-bar animate-in animate-in-delay-1">
        <div class="search-wrapper">
          <span class="material-symbols-rounded search-icon">search</span>
          <input
            type="text"
            class="filter-search"
            placeholder="Buscar usuários..."
            [(ngModel)]="searchQuery"
            (input)="filterUsers()">
          @if (searchQuery) {
            <button class="clear-search" (click)="searchQuery = ''; filterUsers()">
              <span class="material-symbols-rounded">close</span>
            </button>
          }
        </div>
        <div class="filter-chips">
          <button class="chip" [class.active]="roleFilter === ''" (click)="setRoleFilter('')">Todos</button>
          <button class="chip" [class.active]="roleFilter === 'admin'" (click)="setRoleFilter('admin')">Admin</button>
          <button class="chip" [class.active]="roleFilter === 'manager'" (click)="setRoleFilter('manager')">Manager</button>
          <button class="chip" [class.active]="roleFilter === 'user'" (click)="setRoleFilter('user')">Usuário</button>
        </div>
      </div>

      <!-- Users Table -->
      <div class="table-container animate-in animate-in-delay-2">
        <table class="table">
          <thead>
            <tr>
              <th>Usuário</th>
              <th>Email</th>
              <th>Papel</th>
              <th>Status</th>
              <th class="text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (user of filteredUsers; track user.id; let i = $index) {
              <tr>
                <td>
                  <div class="user-cell">
                    <div class="avatar avatar-md" [style.background]="getAvatarGradient(i)">
                      {{ getInitials(user.name) }}
                    </div>
                    <div class="user-cell-info">
                      <span class="user-cell-name">{{ user.name }}</span>
                      <span class="user-cell-id">#{{ user.id }}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="email-text">{{ user.email }}</span>
                </td>
                <td>
                  <span class="role-badge" [class]="user.role">
                    <span class="material-symbols-rounded">{{ getRoleIcon(user.role) }}</span>
                    {{ getRoleLabel(user.role) }}
                  </span>
                </td>
                <td>
                  <span class="badge" [class.active]="user.active" [class.inactive]="!user.active">
                    <span class="material-symbols-rounded">{{ user.active ? 'check_circle' : 'cancel' }}</span>
                    {{ user.active ? 'Ativo' : 'Inativo' }}
                  </span>
                </td>
                <td class="text-right">
                  <div class="action-buttons">
                    <button class="btn-icon-only" title="Editar">
                      <span class="material-symbols-rounded">edit</span>
                    </button>
                    <button class="btn-icon-only danger" title="Excluir">
                      <span class="material-symbols-rounded">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="5">
                  <div class="empty-state">
                    <div class="empty-icon-wrap">
                      <span class="material-symbols-rounded">group</span>
                    </div>
                    <h3>Nenhum usuário encontrado</h3>
                    <p class="text-muted">Tente ajustar os filtros.</p>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .users-page {
      max-width: 1280px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .page-title-area h1 {
      margin-bottom: 0.125rem;
    }

    /* ── Filter Bar ── */
    .filter-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
    }

    .search-wrapper {
      position: relative;
      flex: 1;
      max-width: 360px;
    }

    .search-wrapper .search-icon {
      position: absolute;
      left: 0.875rem;
      top: 50%;
      transform: translateY(-50%);
      font-size: 1.2rem;
      color: var(--gray-400);
      pointer-events: none;
    }

    .filter-search {
      width: 100%;
      padding: 0.625rem 2.5rem 0.625rem 2.75rem;
      border: 1.5px solid var(--gray-200);
      border-radius: var(--radius-full);
      font-size: 0.875rem;
      font-family: inherit;
      color: var(--dark);
      background: var(--surface);
      outline: none;
      transition: all var(--transition);
    }

    .filter-search:focus {
      border-color: var(--primary-light);
      box-shadow: 0 0 0 3px var(--primary-glow);
    }

    .clear-search {
      position: absolute;
      right: 0.5rem;
      top: 50%;
      transform: translateY(-50%);
      width: 28px;
      height: 28px;
      border: none;
      background: var(--gray-100);
      color: var(--gray-500);
      border-radius: var(--radius-full);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all var(--transition);
    }

    .clear-search:hover {
      background: var(--gray-200);
    }

    .clear-search .material-symbols-rounded {
      font-size: 0.9rem;
    }

    .filter-chips {
      display: flex;
      gap: 0.375rem;
    }

    .chip {
      padding: 0.375rem 0.875rem;
      border: 1.5px solid var(--gray-200);
      border-radius: var(--radius-full);
      background: var(--surface);
      color: var(--gray-500);
      font-size: 0.8125rem;
      font-weight: 500;
      font-family: inherit;
      cursor: pointer;
      transition: all var(--transition);
    }

    .chip:hover {
      border-color: var(--gray-300);
      color: var(--dark);
    }

    .chip.active {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
    }

    /* ── User Cell ── */
    .user-cell {
      display: flex;
      align-items: center;
      gap: 0.875rem;
    }

    .user-cell-info {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .user-cell-name {
      font-weight: 600;
      font-size: 0.875rem;
      color: var(--dark);
    }

    .user-cell-id {
      font-size: 0.75rem;
      color: var(--gray-400);
      font-family: 'JetBrains Mono', monospace;
    }

    .email-text {
      color: var(--gray-500);
      font-size: 0.875rem;
    }

    /* ── Role Badge ── */
    .role-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.3rem 0.75rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: capitalize;
    }

    .role-badge .material-symbols-rounded {
      font-size: 0.9rem;
    }

    .role-badge.admin {
      background: rgba(99, 102, 241, 0.1);
      color: var(--primary);
    }

    .role-badge.manager {
      background: rgba(14, 165, 233, 0.1);
      color: var(--secondary);
    }

    .role-badge.user {
      background: rgba(100, 116, 139, 0.08);
      color: var(--gray-500);
    }

    .action-buttons {
      display: flex;
      gap: 0.25rem;
      justify-content: flex-end;
    }

    /* ── Empty State ── */
    .empty-state {
      text-align: center;
      padding: 3rem 2rem;
    }

    .empty-icon-wrap {
      width: 72px;
      height: 72px;
      border-radius: var(--radius-full);
      background: var(--gray-100);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1rem;
    }

    .empty-icon-wrap .material-symbols-rounded {
      font-size: 2rem;
      color: var(--gray-300);
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      .filter-bar {
        flex-direction: column;
        align-items: stretch;
      }

      .search-wrapper {
        max-width: none;
      }

      .filter-chips {
        overflow-x: auto;
      }
    }
  `],
})
export class UsersComponent {
  searchQuery = '';
  roleFilter = '';

  users = [
    { id: 1, name: 'Admin Master', email: 'admin@empresa.com', role: 'admin', active: true },
    { id: 2, name: 'João Silva', email: 'joao@empresa.com', role: 'manager', active: true },
    { id: 3, name: 'Maria Santos', email: 'maria@empresa.com', role: 'user', active: true },
    { id: 4, name: 'Carlos Lima', email: 'carlos@empresa.com', role: 'user', active: false },
  ];

  filteredUsers = [...this.users];

  private avatarGradients = [
    'var(--gradient-primary)',
    'var(--gradient-secondary)',
    'var(--gradient-accent)',
    'var(--gradient-success)',
  ];

  private roleIcons: Record<string, string> = {
    admin: 'shield',
    manager: 'manage_accounts',
    user: 'person',
  };

  private roleLabels: Record<string, string> = {
    admin: 'Admin',
    manager: 'Manager',
    user: 'Usuário',
  };

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  }

  getAvatarGradient(index: number): string {
    return this.avatarGradients[index % this.avatarGradients.length];
  }

  getRoleIcon(role: string): string {
    return this.roleIcons[role] || 'person';
  }

  getRoleLabel(role: string): string {
    return this.roleLabels[role] || role;
  }

  filterUsers(): void {
    let result = [...this.users];

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    }

    if (this.roleFilter) {
      result = result.filter(u => u.role === this.roleFilter);
    }

    this.filteredUsers = result;
  }

  setRoleFilter(role: string): void {
    this.roleFilter = role;
    this.filterUsers();
  }
}
