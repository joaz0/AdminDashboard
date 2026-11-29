import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Componente raiz da aplicação.
 *
 * Renderiza apenas um <router-outlet>. O shell do aplicativo
 * (sidebar + header) só é montado para as rotas protegidas,
 * através do MainLayoutComponent. As telas públicas (login,
 * esqueci a senha, redefinir senha) são renderizadas em tela
 * cheia, fora do shell.
 */
@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet],
    template: `<router-outlet />`,
    styles: [],
})
export class AppComponent {}
