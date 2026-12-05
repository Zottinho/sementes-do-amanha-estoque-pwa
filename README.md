# Sementes do Amanhã — Estoque & Painel Semáforo (MVP)

Aplicação web progressiva (**PWA offline-first**) desenvolvida em **Angular** para o controle ágil de recebimento, monitoramento de validade e baixa de alimentos perecíveis doados à **Associação Sementes do Amanhã** (distrito de Pimentas, Guarulhos - SP).

## Problema Comunitário e Conexão com ODS 2
Na triagem diária de doações de supermercados, o controle manual em cadernos e a conferência visual tardia resultam no descarte precoce de **15% a 20% de alimentos perecíveis** por vencimento. Este MVP atua diretamente na **Meta 2.1 do ODS 2 (Fome Zero e Agricultura Sustentável)** ao priorizar visualmente os itens próximos ao vencimento para distribuição imediata nas cestas básicas.

## Funcionalidades do MVP
* **RF01 — Entrada Simplificada:** Cadastro rápido de lotes em 3 campos obrigatórios (nome, quantidade e data de validade) com gravação local offline.
* **RF02 — Painel Semáforo Multimodal:** Ordenação automática por urgência combinando cor, ícone e texto (*Crítico ≤ 48h*, *Atenção ≤ 7 dias*, *Estável > 7 dias*).
* **RF03 — Baixa de Consumo:** Registro rápido de retirada para cestas básicas ou descarte, atualizando o saldo em tempo real.
* **RF04 — Disponibilidade PWA Offline-First:** Operação integral sem conexão com a internet no galpão de triagem.
* **RF05 / RF06 — Gestão e Segurança (Coordenação):** Área protegida por autenticação (`PBKDF2` via Web Crypto API) para consulta de indicadores de aproveitamento e backup/restauração em JSON.

## Pilha Tecnológica e Arquitetura
* **Padrão Arquitetural:** Arquitetura Monolítica em Camadas no Cliente (*Client-Side Layered SPA/PWA*).
* **Framework Principal:** Angular 19 + TypeScript 5.6.
* **Recursos de Apoio:** `@angular/pwa` (Service Worker), `Angular Material` (UI acessível), `Angular Reactive Forms` e `Dexie.js` (wrapper tipado para `IndexedDB`).
* **Qualidade e Engenharia:** Testes unitários e de integração (Jasmine/Karma), revisão via Pull Requests (PR) e pipeline de Integração Contínua (GitHub Actions).

## Como Executar Localmente
```bash
npm install
ng serve
```
