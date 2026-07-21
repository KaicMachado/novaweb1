# NOVAWEB | Digital Services

Site institucional da NOVAWEB — agência de marketing digital e serviços tecnológicos.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS (cores e fontes da marca em `tailwind.config.ts`)
- Framer Motion (animações e scroll reveal)
- Lucide React (ícones)

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Editando conteúdo

Todo o texto, contato e dado variável do site vem de `/data`, sem precisar tocar em componentes:

- `data/siteConfig.ts` — nome, slogan, tagline, textos de cada seção, Instagram e WhatsApp.
- `data/services.ts` — os 5 pilares de serviço (título, descrição, ícone).
- `data/cases.ts` — os cases/parceiros exibidos em "Parceiros" (nome, categoria, imagem).

Cores e tipografia da marca ficam centralizadas em `tailwind.config.ts` (paleta `brand.*` e `fontFamily.display/body`).
