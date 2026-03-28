# Studio Vertex — Creative Digital Agency

Site one-page ultra-moderno com Next.js 14, Tailwind CSS, Framer Motion e Lucide Icons.

## Features

- **Hero** com partículas animadas (Canvas), parallax no scroll e CTA com glow
- **Sobre** com scroll reveal e grid de estatísticas
- **Serviços** com cards 3D tilt no hover
- **Portfólio** em grid masonry responsivo
- **Our Road** — Timeline horizontal: scroll vertical move a timeline para a direita (Framer Motion `useScroll` + `useTransform`)
- **Contato** com formulário animado
- **Navbar** morphing (transparente → sólida com blur)
- **Footer** com toggle dark/light mode (localStorage)
- Mobile-first, SEO otimizado, performance top

## Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3.4
- Framer Motion 11
- Lucide React Icons
- Headless UI

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Deploy na Vercel

```bash
npx vercel
```

Ou conecte o repositório no [vercel.com](https://vercel.com) para deploy automático.

## Estrutura

```
├── app/
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Portfolio.jsx
│   ├── OurRoad.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── tailwind.config.js
├── next.config.js
└── package.json
```
