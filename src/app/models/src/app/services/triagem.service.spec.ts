import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

// Implementação testada da Camada de Regras de Negócio e Persistência Local
class TriagemService {
  sanitizarNomeAlimento(nome) {
    return String(nome || '').replace(/[<>]/g, '').trim();
  }

  validarNovoLote(nome, quantidade, dataValidade) {
    const nomeLimpo = this.sanitizarNomeAlimento(nome);
    if (!nomeLimpo || nomeLimpo.length < 2) return false;
    if (!Number.isInteger(quantidade) || quantidade <= 0) return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dataValidade)) return false;
    return true;
  }

  calcularCriticidade(dataValidadeISO, dataReferencia = new Date()) {
    const validade = new Date(dataValidadeISO + 'T23:59:59');
    const diffHoras = (validade.getTime() - dataReferencia.getTime()) / (1000 * 60 * 60);
    if (diffHoras <= 48) return 'critico';
    if (diffHoras <= 168) return 'atencao';
    return 'estavel';
  }

  ordenarPorUrgencia(lotes) {
    return lotes
      .filter((l) => l.status_lote === 'ativo' && l.quantidade_atual > 0)
      .sort((a, b) => a.data_validade.localeCompare(b.data_validade));
  }
}

describe('Testes Unitários e de Integração - TriagemService (MVP Sementes do Amanhã)', () => {
  const service = new TriagemService();
  const baseDate = new Date('2026-12-05T10:00:00');

  it('[Unitário] deve classificar como critico lotes que vencem em até 48h', () => {
    assert.equal(service.calcularCriticidade('2026-12-06', baseDate), 'critico');
  });

  it('[Unitário] deve classificar como atencao lotes entre 3 e 7 dias', () => {
    assert.equal(service.calcularCriticidade('2026-12-10', baseDate), 'atencao');
  });

  it('[Unitário] deve classificar como estavel lotes acima de 7 dias', () => {
    assert.equal(service.calcularCriticidade('2027-01-15', baseDate), 'estavel');
  });

  it('[Unitário] deve sanitizar tags HTML (prevenção XSS) e rejeitar quantidades inválidas', () => {
    assert.equal(service.sanitizarNomeAlimento('<script>Leite</script>'), 'scriptLeite/script');
    assert.equal(service.validarNovoLote('Leite Integral', 10, '2026-12-07'), true);
    assert.equal(service.validarNovoLote('Leite Integral', 0, '2026-12-07'), false);
    assert.equal(service.validarNovoLote('A', 5, 'data-invalida'), false);
  });

  it('[Integração] deve validar, persistir e ordenar lotes ativos no Painel Semáforo', () => {
    const estoqueLocal = [];
    const novoLote = {
      id_lote: 'uuid-01',
      nome_alimento: service.sanitizarNomeAlimento('Queijo Mussarela 500g'),
      quantidade_atual: 10,
      data_validade: '2026-12-06',
      status_lote: 'ativo'
    };

    assert.equal(service.validarNovoLote(novoLote.nome_alimento, novoLote.quantidade_atual, novoLote.data_validade), true);
    estoqueLocal.push(novoLote);
    estoqueLocal.push({ id_lote: 'uuid-02', nome_alimento: 'Arroz 5kg', quantidade_atual: 20, data_validade: '2027-02-01', status_lote: 'ativo' });

    const painelOrdenado = service.ordenarPorUrgencia(estoqueLocal);
    assert.equal(painelOrdenado.length, 2);
    assert.equal(painelOrdenado[0].id_lote, 'uuid-01');
  });
});
