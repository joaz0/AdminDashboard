import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="products-page">
      <header class="page-header animate-in">
        <div class="page-title-area">
          <h1>Produtos</h1>
          <p class="text-muted">Gerencie o catálogo de produtos</p>
        </div>
        <button class="btn btn-primary" (click)="openModal()">
          <span class="material-symbols-rounded">add</span>
          Novo Produto
        </button>
      </header>

      <!-- Search & Filter Bar -->
      <div class="filter-bar animate-in animate-in-delay-1">
        <div class="search-wrapper">
          <span class="material-symbols-rounded search-icon">search</span>
          <input
            type="text"
            class="filter-search"
            placeholder="Buscar produtos..."
            [(ngModel)]="searchQuery"
            (input)="filterProducts()">
          @if (searchQuery) {
            <button class="clear-search" (click)="searchQuery = ''; filterProducts()">
              <span class="material-symbols-rounded">close</span>
            </button>
          }
        </div>
        <div class="filter-info">
          <span class="material-symbols-rounded">inventory_2</span>
          <span>{{ filteredProducts.length }} {{ filteredProducts.length === 1 ? 'produto' : 'produtos' }}</span>
        </div>
      </div>

      <!-- Products Table -->
      <div class="table-container animate-in animate-in-delay-2">
        @if (loading) {
          <!-- Skeleton Loading -->
          <div class="loading-rows">
            @for (row of [1,2,3,4,5]; track row) {
              <div class="skeleton-row">
                <div class="skeleton skeleton-text" style="width: 30px;"></div>
                <div class="skeleton skeleton-text" style="width: 160px;"></div>
                <div class="skeleton skeleton-text" style="width: 100px;"></div>
                <div class="skeleton skeleton-text" style="width: 80px;"></div>
                <div class="skeleton skeleton-text" style="width: 50px;"></div>
                <div class="skeleton skeleton-text" style="width: 60px;"></div>
                <div class="skeleton skeleton-text" style="width: 70px;"></div>
              </div>
            }
          </div>
        } @else if (filteredProducts.length === 0 && !loading) {
          <!-- Empty State -->
          <div class="empty-state">
            <div class="empty-icon-wrap">
              <span class="material-symbols-rounded">inventory_2</span>
            </div>
            <h3>{{ searchQuery ? 'Nenhum resultado' : 'Sem produtos' }}</h3>
            <p>{{ searchQuery ? 'Tente ajustar a busca.' : 'Comece adicionando seu primeiro produto.' }}</p>
            @if (!searchQuery) {
              <button class="btn btn-primary" (click)="openModal()">
                <span class="material-symbols-rounded">add</span>
                Adicionar Produto
              </button>
            }
          </div>
        } @else {
          <table class="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Preço</th>
                <th>Estoque</th>
                <th>Status</th>
                <th class="text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              @for (product of filteredProducts; track product.id; let i = $index) {
                <tr>
                  <td>
                    <span class="td-id">#{{ product.id }}</span>
                  </td>
                  <td>
                    <div class="product-name-cell">
                      <div class="product-avatar" [style.background]="getProductColor(i)">
                        <span class="material-symbols-rounded">inventory_2</span>
                      </div>
                      <div class="product-name-wrap">
                        <span class="product-name">{{ product.name }}</span>
                        @if (product.description) {
                          <span class="product-desc">{{ product.description | slice:0:40 }}{{ product.description.length > 40 ? '...' : '' }}</span>
                        }
                      </div>
                    </div>
                  </td>
                  <td>
                    <span class="category-chip">{{ getCategoryLabel(product.category) }}</span>
                  </td>
                  <td>
                    <span class="price-value">R$ {{ product.price | number:'1.2-2' }}</span>
                  </td>
                  <td>
                    <span class="stock-value" [class.low-stock]="product.stock < 10">
                      {{ product.stock }}
                      @if (product.stock < 10) {
                        <span class="material-symbols-rounded stock-warn">warning</span>
                      }
                    </span>
                  </td>
                  <td>
                    <span class="badge" [class.active]="product.active" [class.inactive]="!product.active">
                      <span class="material-symbols-rounded">{{ product.active ? 'check_circle' : 'cancel' }}</span>
                      {{ product.active ? 'Ativo' : 'Inativo' }}
                    </span>
                  </td>
                  <td class="text-right">
                    <div class="action-buttons">
                      <button class="btn-icon-only" (click)="editProduct(product)" title="Editar">
                        <span class="material-symbols-rounded">edit</span>
                      </button>
                      <button class="btn-icon-only danger" (click)="confirmDelete(product)" title="Excluir">
                        <span class="material-symbols-rounded">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>

      <!-- Create/Edit Modal -->
      @if (showModal) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <div class="modal-title-area">
                <div class="modal-icon" [style.background]="editingProduct ? 'rgba(14, 165, 233, 0.1)' : 'rgba(99, 102, 241, 0.1)'">
                  <span class="material-symbols-rounded" [style.color]="editingProduct ? '#0ea5e9' : '#6366f1'">
                    {{ editingProduct ? 'edit' : 'add_box' }}
                  </span>
                </div>
                <div>
                  <h2>{{ editingProduct ? 'Editar' : 'Novo' }} Produto</h2>
                  <p class="text-muted text-sm">{{ editingProduct ? 'Atualize os dados do produto.' : 'Preencha os dados do novo produto.' }}</p>
                </div>
              </div>
              <button class="btn-icon-only" (click)="closeModal()">
                <span class="material-symbols-rounded">close</span>
              </button>
            </div>

            <form (ngSubmit)="saveProduct()" class="modal-body">
              <div class="form-group">
                <label class="form-label">Nome *</label>
                <input type="text" class="form-input" [(ngModel)]="formData.name" name="name" required minlength="3" placeholder="Nome do produto">
              </div>
              <div class="form-group">
                <label class="form-label">Descrição</label>
                <textarea class="form-input" [(ngModel)]="formData.description" name="description" rows="3" placeholder="Descrição do produto"></textarea>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Preço *</label>
                  <input type="number" class="form-input" [(ngModel)]="formData.price" name="price" required min="0.01" step="0.01" placeholder="0.00">
                </div>
                <div class="form-group">
                  <label class="form-label">Estoque *</label>
                  <input type="number" class="form-input" [(ngModel)]="formData.stock" name="stock" required min="0" placeholder="0">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Categoria *</label>
                <select class="form-input" [(ngModel)]="formData.category" name="category" required>
                  <option value="">Selecione...</option>
                  <option value="electronics">Eletrônicos</option>
                  <option value="clothing">Vestuário</option>
                  <option value="food">Alimentos</option>
                  <option value="furniture">Móveis</option>
                  <option value="toys">Brinquedos</option>
                  <option value="other">Outros</option>
                </select>
              </div>
              <div class="modal-actions">
                <button type="button" class="btn btn-secondary" (click)="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-primary">
                  <span class="material-symbols-rounded">{{ editingProduct ? 'save' : 'add' }}</span>
                  {{ editingProduct ? 'Salvar' : 'Criar Produto' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      }

      <!-- Confirm Delete Dialog -->
      @if (showConfirm) {
        <div class="confirm-overlay" (click)="showConfirm = false">
          <div class="confirm-dialog" (click)="$event.stopPropagation()">
            <div class="confirm-icon">
              <span class="material-symbols-rounded">delete_forever</span>
            </div>
            <h3>Excluir Produto</h3>
            <p class="text-muted">Tem certeza que deseja excluir <strong>{{ productToDelete?.name }}</strong>? Esta ação não poderá ser desfeita.</p>
            <div class="confirm-actions">
              <button class="btn btn-secondary" (click)="showConfirm = false">Cancelar</button>
              <button class="btn btn-danger" (click)="deleteConfirmed()">
                <span class="material-symbols-rounded">delete</span>
                Excluir
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .products-page {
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
    }

    .search-wrapper {
      position: relative;
      flex: 1;
      max-width: 400px;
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

    .filter-info {
      display: flex;
      align-items: center;
      gap: 0.375rem;
      font-size: 0.8125rem;
      color: var(--gray-500);
      font-weight: 500;
      white-space: nowrap;
    }

    .filter-info .material-symbols-rounded {
      font-size: 1.1rem;
    }

    /* ── Table Enhancements ── */
    .td-id {
      font-family: 'JetBrains Mono', 'Fira Code', monospace;
      font-size: 0.8125rem;
      color: var(--gray-400);
      font-weight: 500;
    }

    .product-name-cell {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .product-avatar {
      width: 36px;
      height: 36px;
      border-radius: var(--radius);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .product-avatar .material-symbols-rounded {
      font-size: 1.1rem;
      color: white;
    }

    .product-name-wrap {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .product-name {
      font-weight: 600;
      color: var(--dark);
      font-size: 0.875rem;
    }

    .product-desc {
      font-size: 0.75rem;
      color: var(--gray-400);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .category-chip {
      display: inline-block;
      padding: 0.25rem 0.625rem;
      background: var(--gray-100);
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--gray-700);
    }

    .price-value {
      font-weight: 700;
      color: var(--dark);
      font-family: 'Outfit', sans-serif;
    }

    .stock-value {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-weight: 600;
    }

    .stock-value.low-stock {
      color: var(--warning);
    }

    .stock-warn {
      font-size: 0.9rem;
    }

    .action-buttons {
      display: flex;
      gap: 0.25rem;
      justify-content: flex-end;
    }

    /* ── Empty State ── */
    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
    }

    .empty-icon-wrap {
      width: 80px;
      height: 80px;
      border-radius: var(--radius-full);
      background: var(--gray-100);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.25rem;
    }

    .empty-icon-wrap .material-symbols-rounded {
      font-size: 2.5rem;
      color: var(--gray-300);
    }

    .empty-state h3 {
      margin-bottom: 0.5rem;
    }

    .empty-state p {
      margin-bottom: 1.5rem;
      max-width: 300px;
      margin-left: auto;
      margin-right: auto;
    }

    /* ── Loading Skeleton ── */
    .loading-rows {
      padding: 1.25rem;
    }

    .skeleton-row {
      display: flex;
      gap: 2rem;
      align-items: center;
      padding: 1rem 0;
      border-bottom: 1px solid var(--gray-100);
    }

    .skeleton-row:last-child {
      border-bottom: none;
    }

    /* ── Modal ── */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: overlayFadeIn 0.2s ease;
      padding: 1rem;
    }

    .modal {
      background: var(--surface);
      border-radius: var(--radius-2xl);
      width: 100%;
      max-width: 520px;
      max-height: 90vh;
      overflow-y: auto;
      animation: modalSlideIn 0.35s var(--ease-out-expo);
      box-shadow: var(--shadow-xl);
    }

    .modal-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      padding: 1.5rem 1.5rem 0;
    }

    .modal-title-area {
      display: flex;
      align-items: center;
      gap: 0.875rem;
    }

    .modal-icon {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .modal-icon .material-symbols-rounded {
      font-size: 1.3rem;
    }

    .modal-header h2 {
      font-size: 1.125rem;
      margin-bottom: 0;
    }

    .modal-body {
      padding: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
      padding-top: 0.5rem;
    }

    @media (max-width: 640px) {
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

      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  showModal = false;
  showConfirm = false;
  loading = true;
  searchQuery = '';
  editingProduct: Product | null = null;
  productToDelete: Product | null = null;
  formData = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: '',
  };

  private productColors = [
    'var(--gradient-primary)',
    'var(--gradient-secondary)',
    'var(--gradient-success)',
    'var(--gradient-accent)',
  ];

  private categoryLabels: Record<string, string> = {
    electronics: 'Eletrônicos',
    clothing: 'Vestuário',
    food: 'Alimentos',
    furniture: 'Móveis',
    toys: 'Brinquedos',
    other: 'Outros',
  };

  constructor(
    private productService: ProductService,
    private toast: ToastService,
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAll().subscribe({
      next: (res) => {
        this.products = res.data;
        this.filterProducts();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  filterProducts(): void {
    if (!this.searchQuery.trim()) {
      this.filteredProducts = [...this.products];
    } else {
      const q = this.searchQuery.toLowerCase();
      this.filteredProducts = this.products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }
  }

  getProductColor(index: number): string {
    return this.productColors[index % this.productColors.length];
  }

  getCategoryLabel(key: string): string {
    return this.categoryLabels[key] || key;
  }

  openModal(): void {
    this.showModal = true;
    this.editingProduct = null;
    this.formData = { name: '', description: '', price: 0, stock: 0, category: '' };
  }

  editProduct(product: Product): void {
    this.editingProduct = product;
    this.formData = {
      name: product.name,
      description: product.description || '',
      price: Number(product.price),
      stock: product.stock,
      category: product.category,
    };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  saveProduct(): void {
    if (this.editingProduct) {
      this.productService.update(this.editingProduct.id, this.formData).subscribe({
        next: () => {
          this.toast.success('Produto atualizado com sucesso!');
          this.closeModal();
          this.loadProducts();
        },
      });
    } else {
      this.productService.create(this.formData).subscribe({
        next: () => {
          this.toast.success('Produto criado com sucesso!');
          this.closeModal();
          this.loadProducts();
        },
      });
    }
  }

  confirmDelete(product: Product): void {
    this.productToDelete = product;
    this.showConfirm = true;
  }

  deleteConfirmed(): void {
    if (this.productToDelete) {
      this.productService.delete(this.productToDelete.id).subscribe({
        next: () => {
          this.toast.success('Produto removido com sucesso!');
          this.showConfirm = false;
          this.productToDelete = null;
          this.loadProducts();
        },
      });
    }
  }
}
