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
  styles: [],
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
