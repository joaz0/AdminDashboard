import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <!-- Welcome Hero -->
      <div class="welcome-card animate-in">
        <div class="welcome-content">
          <div class="welcome-text">
            <span class="welcome-greeting">Bom dia, Admin! 👋</span>
            <h1>Painel de Controle</h1>
            <p>Aqui está o resumo de hoje. Tudo está funcionando perfeitamente.</p>
          </div>
          <div class="welcome-date">
            <span class="material-symbols-rounded">calendar_today</span>
            <span>{{ today }}</span>
          </div>
        </div>
        <div class="welcome-decoration">
          <div class="deco-circle deco-1"></div>
          <div class="deco-circle deco-2"></div>
          <div class="deco-circle deco-3"></div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        @for (stat of statsCards; track stat.label; let i = $index) {
          <div class="stat-card animate-in" [style.animation-delay]="(i * 0.07) + 's'">
            <div class="stat-icon-wrap" [style.background]="stat.iconBg">
              <span class="material-symbols-rounded" [style.color]="stat.iconColor">{{ stat.icon }}</span>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
            <div class="stat-trend" [class.positive]="stat.trendUp" [class.negative]="!stat.trendUp">
              <span class="material-symbols-rounded trend-arrow">{{ stat.trendUp ? 'trending_up' : 'trending_down' }}</span>
              <span class="trend-value">{{ stat.trend }}</span>
            </div>
          </div>
        }
      </div>

      <div class="dashboard-grid">
        <!-- Quick Actions -->
        <section class="quick-actions animate-in animate-in-delay-4">
          <h2 class="section-title">
            <span class="material-symbols-rounded">bolt</span>
            Ações Rápidas
          </h2>
          <div class="actions-grid">
            <a routerLink="/products" class="action-card">
              <div class="action-icon-wrap" style="background: var(--gradient-primary);">
                <span class="material-symbols-rounded">add_box</span>
              </div>
              <span class="action-label">Novo Produto</span>
              <span class="action-arrow material-symbols-rounded">arrow_forward</span>
            </a>
            <a routerLink="/users" class="action-card">
              <div class="action-icon-wrap" style="background: var(--gradient-secondary);">
                <span class="material-symbols-rounded">person_add</span>
              </div>
              <span class="action-label">Novo Usuário</span>
              <span class="action-arrow material-symbols-rounded">arrow_forward</span>
            </a>
            <a routerLink="/products" class="action-card">
              <div class="action-icon-wrap" style="background: var(--gradient-success);">
                <span class="material-symbols-rounded">bar_chart</span>
              </div>
              <span class="action-label">Ver Relatórios</span>
              <span class="action-arrow material-symbols-rounded">arrow_forward</span>
            </a>
          </div>
        </section>

        <!-- Recent Activity -->
        <section class="activity-section animate-in animate-in-delay-5">
          <h2 class="section-title">
            <span class="material-symbols-rounded">history</span>
            Atividade Recente
          </h2>
          <div class="activity-list">
            @for (activity of recentActivity; track activity.id; let i = $index) {
              <div class="activity-item" [style.animation-delay]="(i * 0.05 + 0.3) + 's'">
                <div class="activity-dot" [style.background]="activity.color"></div>
                <div class="activity-content">
                  <span class="activity-action">{{ activity.action }}</span>
                  <span class="activity-time">{{ activity.time }}</span>
                </div>
                <span class="material-symbols-rounded activity-icon" [style.color]="activity.color">{{ activity.icon }}</span>
              </div>
            }
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [],
})
export class DashboardComponent {
  today = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  statsCards = [
    {
      icon: 'inventory_2',
      label: 'Produtos',
      value: '128',
      trend: '+12%',
      trendUp: true,
      iconBg: 'rgba(99, 102, 241, 0.1)',
      iconColor: '#6366f1',
    },
    {
      icon: 'group',
      label: 'Usuários',
      value: '45',
      trend: '+8%',
      trendUp: true,
      iconBg: 'rgba(14, 165, 233, 0.1)',
      iconColor: '#0ea5e9',
    },
    {
      icon: 'payments',
      label: 'Receita',
      value: 'R$ 12.450',
      trend: '+23%',
      trendUp: true,
      iconBg: 'rgba(34, 197, 94, 0.1)',
      iconColor: '#22c55e',
    },
    {
      icon: 'shopping_cart',
      label: 'Pedidos',
      value: '89',
      trend: '-3%',
      trendUp: false,
      iconBg: 'rgba(245, 158, 11, 0.1)',
      iconColor: '#f59e0b',
    },
  ];

  recentActivity = [
    { id: 1, action: 'Novo produto "Notebook Pro" adicionado', time: 'Há 12 minutos', icon: 'inventory_2', color: '#6366f1' },
    { id: 2, action: 'Pedido #1234 confirmado', time: 'Há 28 minutos', icon: 'check_circle', color: '#22c55e' },
    { id: 3, action: 'Usuário "Maria Santos" atualizado', time: 'Há 1 hora', icon: 'person', color: '#0ea5e9' },
    { id: 4, action: 'Estoque baixo: "Mouse Gamer RGB"', time: 'Há 2 horas', icon: 'warning', color: '#f59e0b' },
    { id: 5, action: 'Novo pedido #1235 recebido', time: 'Há 3 horas', icon: 'shopping_cart', color: '#a855f7' },
  ];
}
