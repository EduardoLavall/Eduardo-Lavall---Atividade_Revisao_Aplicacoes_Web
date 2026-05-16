
# Atividade: Revisão — Aplicações Web (React)

**Aluno:** Eduardo Lavall • **Professor:** André F. dos Santos • **Data:** 15/05/2026

---

## Instalar & Executar (comece por aqui)

Instale dependências e inicie o servidor de desenvolvimento:

```powershell
npm install
npm run dev
```

Depois abra: http://localhost:5174/ (o Vite pode escolher outra porta automaticamente)

---

## Visão Rápida

Aplicação SPA em React criada para a disciplina de Aplicações Web — demonstra: componentes reutilizáveis, roteamento com React Router, formulários controlados, tema claro/escuro com persistência, responsividade mobile-first e microanimações elegantes.

## Principais recursos

- Tema claro/escuro com persistência em `localStorage`
- Navegação SPA sem reload (React Router)
- Formulário moderno com feedback visual e mensagem animada de sucesso
- Layout responsivo e mobile-first
- Cursor customizado e transições suaves entre páginas
- Ícones lucide (estilo shadcn)

---

## Estrutura de arquivos

| Caminho | Descrição |
|---|---|
| [index.html](index.html) | Entrada HTML do Vite |
| [package.json](package.json) | Scripts e dependências |
| [vite.config.js](vite.config.js) | Configuração do Vite |
| [src/main.jsx](src/main.jsx) | Ponto de entrada React |
| [src/App.jsx](src/App.jsx) | Layout, rotas e overlay de transição |
| [src/components/](src/components/) | `Navbar`, `ThemeToggle`, `Cursor` e componentes UI |
| [src/pages/](src/pages/) | `Home.jsx`, `Cadastro.jsx` (páginas principais) |
| [src/styles/global.css](src/styles/global.css) | Estilos globais e variáveis de tema |

---

## Diagrama simples (rotas)

```mermaid
flowchart LR
	A[Home] --> B[Cadastro]
	B --> A
	style A fill:#0b0d10,stroke:#ff1a44,stroke-width:1px,color:#ffffff
	style B fill:#0b0d10,stroke:#ff1a44,stroke-width:1px,color:#ffffff
```

---

## Design & Paleta

- Cor principal: vermelho neon (`--neon-red`)
- Tema dark: fundo escuro elegante com accents neon
- Tema light: fundo claro sofisticado com neon suavizado

Pequenos detalhes: sombras suaves, bordas arredondadas, microinterações e foco em desempenho.

---

## Como estender

- Adicionar validação (ex.: máscaras CPF/telefone) em `src/pages/Cadastro.jsx`
- Melhorar acessibilidade: `aria-*` e `:focus-visible` nas entradas
- Incluir testes unitários/integração e linting (ESLint/Prettier)

---

## Execução em produção

Gerar build e servir a pasta `dist`:

```powershell
npm run build
npm run preview
```

---

## Créditos

- Implementado por Eduardo Lavall — Trabalho para a disciplina de Aplicações Web (UFN)

