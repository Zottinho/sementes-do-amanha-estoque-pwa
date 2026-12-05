export interface LoteAlimento {
  id_lote: string;
  nome_alimento: string;
  quantidade_inicial: number;
  quantidade_atual: number;
  data_validade: string; // ISO AAAA-MM-DD
  data_entrada: string;
  status_lote: 'ativo' | 'esgotado';
}

export interface MovimentacaoSaida {
  id_movimentacao: string;
  id_lote: string;
  quantidade_retirada: number;
  motivo_saida: 'cesta_distribuicao' | 'descarte_vencido';
  data_saida: string;
}

export type NivelCriticidade = 'critico' | 'atencao' | 'estavel';
