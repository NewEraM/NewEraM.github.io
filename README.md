# Guilherme Muniz — Portfólio Full Stack

Portfólio profissional Full Stack desenvolvido com **Next.js, React e TypeScript**, preparado para exportação estática e publicação no GitHub Pages.

## Stack

- Next.js (App Router)
- React
- TypeScript
- CSS responsivo com identidade visual própria
- Logotipos de tecnologias na seção de competências
- GitHub Actions + GitHub Pages

## Executar localmente

Requisitos: Node.js 22 ou superior e npm.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Validar e gerar a versão estática

```bash
npm run typecheck
npm run build
```

O Next.js exporta o site para a pasta `out/`. Essa pasta é publicada automaticamente pelo workflow do GitHub Actions.

## Publicar no GitHub Pages

Para utilizar o endereço principal `https://neweram.github.io`, crie um repositório público com o nome exato:

```text
NewEraM.github.io
```

Depois:

1. Envie todo o conteúdo deste projeto para a branch `main` desse repositório.
2. Abra **Settings → Pages** no GitHub.
3. Em **Build and deployment → Source**, selecione **GitHub Actions**.
4. Faça um push na branch `main` ou execute manualmente o workflow **Deploy portfolio to GitHub Pages** em **Actions**.
5. Quando o workflow terminar com sucesso, o site ficará disponível em `https://neweram.github.io`.

O workflow já instala as dependências, gera o export estático da pasta `out/` e publica no GitHub Pages.

> O projeto usa `output: 'export'` e `trailingSlash: true`. Como o GitHub Pages serve arquivos estáticos, não estão disponíveis recursos que exigem um servidor Next.js em tempo de execução, como API Routes, Server Actions, autenticação server-side ou otimização dinâmica de imagens. Para este portfólio, os links de contato usam `mailto:` e os recursos visuais são arquivos locais.

## Tecnologias apresentadas

A seção de tecnologias utiliza logotipos visuais para Python, JavaScript, TypeScript, HTML5, CSS3, React, Next.js, Vite, FastAPI, SQLAlchemy, Alembic, JWT, Stripe, PostgreSQL, SQLite, Redis, Docker, Podman, Apache Kafka, Pytest, Git e GitHub. C# aparece identificado como tecnologia em aprendizado. A maioria dos ícones é carregada do Simple Icons CDN e do Devicon CDN. CSS3, C# e Alembic usam SVGs locais em `public/icons/`, e todos os ícones externos possuem fallback textual para evitar imagens quebradas quando uma CDN estiver indisponível.

## Personalização

- Foto: `public/images/guilherme-muniz.webp`
- Logo Ryderszone: `public/images/ryderszone-logo.webp`
- Conteúdo e projetos: `src/components/Portfolio.tsx`
- SEO e metadados: `src/app/layout.tsx`
- Identidade visual e responsividade: `src/app/globals.css`

## Projetos apresentados

- **LabControl:** projeto Full Stack em desenvolvimento, com interface web, APIs, gestão de laboratórios, autenticação, autorização baseada em papéis, PostgreSQL e testes.
- **Ryderszone Streetwear:** participação no backend e integração do fluxo de pagamento com Stripe. O desenvolvimento integral da loja é apresentado como trabalho colaborativo.
- **API To-Do List:** API REST com CRUD, autenticação HTTP Basic, validação, paginação e persistência em SQLite.
- **Interfaces e aplicações web:** projetos práticos com React e JavaScript.

---

Desenvolvido por Guilherme Muniz · [GitHub](https://github.com/NewEraM) · [LinkedIn](https://www.linkedin.com/in/guilherme-muniz-dev/)
