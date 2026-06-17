# LinguoVerse

Plataforma de aprendizado de idiomas com interface gamificada no estilo Duolingo.
Construída com **Next.js (App Router) + TypeScript + Tailwind CSS**.

> Esta é a primeira entrega: um **MVP web** totalmente funcional e responsivo
> (celular, tablet e desktop). Backend, IA própria e app mobile (Flutter) virão
> em entregas seguintes — a arquitetura de conteúdo já foi pensada para isso.

## O que já funciona

- **Onboarding**: escolha o idioma e comece a aprender em segundos.
- **Trilha de lições** estilo Duolingo, com unidades coloridas e nós de progresso.
- **5 tipos de exercícios**: múltipla escolha, escutar (Web Speech API),
  tradução livre, montar a frase e combinar pares.
- **Gamificação**: XP, níveis, ofensiva (streak), corações, gemas, conquistas e
  ranking semanal.
- **Multi-idioma por dados**: adicionar um idioma é só editar
  `src/lib/languages.ts` e registrar um curso em `src/lib/courses.ts`.
- **Progresso salvo** localmente (localStorage) — pronto para plugar um backend.

Idiomas com conteúdo jogável hoje: **Inglês** e **Espanhol** (para falantes de
português). Os demais aparecem no catálogo como "em breve".

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

Outros comandos:

```bash
npm run build   # build de produção
npm run start   # servir o build
npm run lint    # ESLint
```

## Estrutura

```
src/
  app/
    page.tsx           # landing page
    login/             # onboarding (escolha de idioma + nome)
    learn/             # trilha de lições
    lesson/            # player de lição (exercícios)
    profile/           # perfil, conquistas, troca de idioma
    leaderboard/       # ranking semanal
  components/
    AppShell.tsx       # navegação (sidebar desktop + bottom nav mobile)
    Mascot.tsx         # mascote (SVG)
  lib/
    types.ts           # modelo de domínio
    languages.ts       # catálogo de idiomas
    courses.ts         # conteúdo dos cursos (dados)
    gamification.ts    # XP, níveis, conquistas, streak
    store.tsx          # estado global + persistência (localStorage)
    leaderboard.ts     # ranking
    speech.ts          # text-to-speech (Web Speech API)
    util.ts            # utilidades (shuffle, normalize)
```

## Roadmap

- Backend (NestJS) + PostgreSQL + Redis e autenticação real (JWT/OAuth).
- IA educacional (correção de gramática/pronúncia, exercícios adaptativos).
- App mobile com Flutter (Android/iOS) reaproveitando o modelo de conteúdo.
- Painel administrativo, monetização (planos) e comunidade.
