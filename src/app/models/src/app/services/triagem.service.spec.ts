import { TriagemService } from './triagem.service';

describe('TriagemService', () => {
  const service = new TriagemService();
  const baseDate = new Date('2026-12-05T10:00:00');

  it('deve classificar como critico lotes que vencem em ate 48h', () => {
    expect(service.calcularCriticidade('2026-12-06', baseDate)).toBe('critico');
  });

  it('deve classificar como atencao lotes entre 3 e 7 dias', () => {
    expect(service.calcularCriticidade('2026-12-10', baseDate)).toBe('atencao');
  });

  it('deve classificar como estavel lotes acima de 7 dias', () => {
    expect(service.calcularCriticidade('2027-01-15', baseDate)).toBe('estavel');
  });
});
