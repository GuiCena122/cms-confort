# CMS Confort — Ménage & Services Hôteliers

Web app mobile-first para a CMS Confort, empresa de ménage premium e serviços hoteleiros em Paris & Île-de-France.

**Slogan:** Votre confort, notre priorité.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS 3** — tokens customizados: `navy`, `gold`, `surface`, `muted`
- Sem banco de dados — formulários enviam via API routes simples (logs no servidor)

## Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Redireciona para `/accueil` |
| `/accueil` | Home — logo, valores, CTAs, serviços |
| `/reservations` | Reserva em 3 etapas (serviço → detalhes → confirmação) |
| `/contact` | Contato — telefone, WhatsApp, email, formulário |
| `/services` | Catálogo de serviços |
| `/avis` | Avisos de clientes |
| `/profil` | Espaço cliente (login) |
| `/api/reservations` | POST — recebe reservas (honeypot anti-spam) |
| `/api/contact` | POST — recebe mensagens de contato |

## Scripts

```bash
npm run dev      # desenvolvimento (localhost:3000)
npm run build    # build de produção
npm run start    # servir o build
```

## Deploy na Vercel

1. Push para o GitHub (repositório conectado)
2. [vercel.com](https://vercel.com) → **Add New Project** → importar o repo
3. Framework auto-detectado (Next.js) — nenhuma env var obrigatória
4. Cada push na `main` gera deploy automático

## Desenvolvimento

- Mobile-first: base em ~375px, breakpoints `sm:` (640px), `lg:` (1024px), `xl:` (1280px)
- Touch targets mínimos de 44px
- BottomNav fixa no mobile; top bar no desktop (`lg:`)
