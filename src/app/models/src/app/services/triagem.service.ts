import { LoteAlimento, NivelCriticidade } from '../models/estoque.model';

export class TriagemService {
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
