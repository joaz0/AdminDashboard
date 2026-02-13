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
  styles: [`
    .dashboard {
      max-width: 1280px;
    }

    /* ── Welcome Card ── */
    .welcome-card {
      position: relative;
      background: var(--gradient-primary);
      border-radius: var(--radius-2xl);
      padding: 2rem 2.25rem;
      color: white;
      margin-bottom: 1.75rem;
      overflow: hidden;
      box-shadow: var(--shadow-lg), 0 8px 32px rgba(99, 102, 241, 0.25);
    }

    .welcome-content {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
    }

    .welcome-greeting {
      font-size: 0.875rem;
      opacity: 0.85;
      display: block;
      margin-bottom: 0.25rem;
    }

    .welcome-card h1 {
      color: white;
      font-size: 1.75rem;
      margin-bottom: 0.375rem;
    }

    .welcome-card p {
      color: rgba(255,255,255,0.75);
      font-size: 0.9rem;
      max-width: 440px;
    }

    .welcome-date {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255,255,255,0.15);
      backdrop-filter: blur(8px);
      padding: 0.5rem 1rem;
      border-radius: var(--radius-full);
      font-size: 0.8125rem;
      white-space: nowrap;
    }

    .welcome-date .material-symbols-rounded {
      font-size: 1.1rem;
    }

    .welcome-decoration {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .deco-circle {
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.06);
    }

    .deco-1 { width: 200px; height: 200px; top: -60px; right: -40px; }
    .deco-2 { width: 120px; height: 120px; bottom: -30px; right: 120px; background: rgba(255,255,255,0.04); }
    .deco-3 { width: 80px; height: 80px; top: 20px; right: 200px; background: rgba(255,255,255,0.05); }

    /* ── Stats Grid ── */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
      margin-bottom: 1.75rem;
    }

    @media (max-width: 1100px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 640px) {
      .stats-grid { grid-template-columns: 1fr; }
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      background: var(--surface);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-sm);
      border: 1px solid rgba(0,0,0,0.04);
      transition: all var(--transition);
      position: relative;
      overflow: hidden;
    }

    .stat-card::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      opacity: 0;
      transition: opacity var(--transition);
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.02), rgba(168, 85, 247, 0.02));
    }

    .stat-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
    }

    .stat-card:hover::after {
      opacity: 1;
    }

    .stat-icon-wrap {
      width: 52px;
      height: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--radius-lg);
      flex-shrink: 0;
    }

    .stat-icon-wrap .material-symbols-rounded {
      font-size: 1.5rem;
    }

    .stat-info {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }

    .stat-value {
      font-family: 'Outfit', sans-serif;
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--dark);
      letter-spacing: -0.02em;
      line-height: 1.2;
      animation: countUp 0.6s var(--ease-out-expo) both;
    }

    .stat-label {
      color: var(--gray-500);
      font-size: 0.8125rem;
      font-weight: 500;
    }

    .stat-trend {
      display: flex;
      align-items: center;
      gap: 0.2rem;
      padding: 0.2rem 0.5rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
      flex-shrink: 0;
    }

    .stat-trend.positive {
      background: var(--success-light);
      color: var(--success);
    }

    .stat-trend.negative {
      background: var(--danger-light);
      color: var(--danger);
    }

    .trend-arrow {
      font-size: 1rem;
    }

    /* ── Dashboard Grid ── */
    .dashboard-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }

    @media (max-width: 900px) {
      .dashboard-grid { grid-template-columns: 1fr; }
    }

    .section-title {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.125rem;
      margin-bottom: 1.25rem;
    }

    .section-title .material-symbols-rounded {
      color: var(--primary);
      font-size: 1.3rem;
    }

    /* ── Quick Actions ── */
    .quick-actions {
      background: var(--surface);
      border-radius: var(--radius-xl);
      padding: 1.5rem;
      box-shadow: var(--shadow-sm);
      border: 1px solid rgba(0,0,0,0.04);
    }

    .actions-grid {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .action-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.25rem;
      background: var(--gray-100);
      border-radius: var(--radius-lg);
      text-decoration: none;
      color: var(--dark);
      transition: all var(--transition);
      border: 1px solid transparent;
    }

    .action-card:hover {
      background: var(--surface);
      border-color: var(--gray-200);
      box-shadow: var(--shadow-sm);
      transform: translateX(4px);
      color: var(--dark);
    }

    .action-icon-wrap {
      width: 40px;
      height: 40px;
      border-radius: var(--radius);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .action-icon-wrap .material-symbols-rounded {
      font-size: 1.2rem;
      color: white;
    }

    .action-label {
      flex: 1;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .action-arrow {
      color: var(--gray-400);
      font-size: 1.1rem;
      transition: transform var(--transition);
    }

    .action-card:hover .action-arrow {
      transform: translateX(4px);
      color: var(--primary);
    }

    /* ── Activity Section ── */
    .activity-section {
      background: var(--surface);
      border-radius: var(--radius-xl);
      padding: 1.5rem;
      box-shadow: var(--shadow-sm);
      border: 1px solid rgba(0,0,0,0.04);
    }

    .activity-list {
      display: flex;
      flex-direction: column;
    }

    .activity-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.875rem 0;
      border-bottom: 1px solid var(--gray-100);
      animation: fadeInUp 0.4s var(--ease-out-expo) both;
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-dot {
      width: 8px;
      height: 8px;
      border-radius: var(--radius-full);
      flex-shrink: 0;
    }

    .activity-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .activity-action {
      font-size: 0.8125rem;
      font-weight: 500;
      color: var(--dark);
    }

    .activity-time {
      font-size: 0.75rem;
      color: var(--gray-400);
    }

    .activity-icon {
      font-size: 1.2rem;
      opacity: 0.5;
    }

    /* ── Responsive ── */
    @media (max-width: 640px) {
      .welcome-content {
        flex-direction: column;
        gap: 1rem;
      }

      .welcome-card {
        padding: 1.5rem;
      }

      .welcome-card h1 {
        font-size: 1.375rem;
      }
    }
  `],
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
