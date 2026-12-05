import { LoteAlimento, NivelCriticidade } from '../models/estoque.model';

export class TriagemService {
  // Sanitiza o nome do alimento removendo tags HTML (prevenção XSS - OWASP A03)
  sanitizarNomeAlimento(nome: string): string {
    return nome.replace(/[<>]/g, '').trim();
  }

  validarNovoLote(nome: string, quantidade: number, dataValidade: string): boolean {
    const nomeLimpo = this.sanitizarNomeAlimento(nome);
    if (!nomeLimpo || nomeLimpo.length < 2) return false;
    if (!Number.isInteger(quantidade) || quantidade <= 0) return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dataValidade)) return false;
    return true;
  }

  calcularCriticidade(dataValidadeISO: string, dataReferencia: Date = new Date()): NivelCriticidade {
    const validade = new Date(dataValidadeISO + 'T23:59:59');
    const diffHoras = (validade.getTime() - dataReferencia.getTime()) / (1000 * 60 * 60);

    if (diffHoras <= 48) return 'critico';
    if (diffHoras <= 168) return 'atencao';
    return 'estavel';
  }

  ordenarPorUrgencia(lotes: LoteAlimento[]): LoteAlimento[] {
    return lotes
      .filter((l) => l.status_lote === 'ativo' && l.quantidade_atual > 0)
      .sort((a, b) => a.data_validade.localeCompare(b.data_validade));
  }
}
