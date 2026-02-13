import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

/**
 * Serviço centralizado para notificações (Toasts)
 * Abstrai a biblioteca ngx-toastr para facilitar manutenção
 */
@Injectable({
    providedIn: 'root',
})
export class ToastService {
    constructor(private toastr: ToastrService) { }

    /**
     * Exibe notificação de sucesso
     */
    success(message: string, title: string = 'Sucesso!'): void {
        this.toastr.success(message, title);
    }

    /**
     * Exibe notificação de erro
     */
    error(message: string, title: string = 'Erro!'): void {
        this.toastr.error(message, title);
    }

    /**
     * Exibe notificação de aviso
     */
    warning(message: string, title: string = 'Atenção!'): void {
        this.toastr.warning(message, title);
    }

    /**
     * Exibe notificação informativa
     */
    info(message: string, title: string = 'Informação'): void {
        this.toastr.info(message, title);
    }

    /**
     * Exibe lista de erros de validação (formatado para Zod)
     */
    validationErrors(errors: { field: string; message: string }[]): void {
        const errorList = errors.map(e => `• ${e.field}: ${e.message}`).join('\n');
        this.toastr.error(errorList, 'Erro de Validação', {
            enableHtml: false,
            timeOut: 6000,
        });
    }
}
