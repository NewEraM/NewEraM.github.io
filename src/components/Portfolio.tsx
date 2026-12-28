'use client';

import { useState } from 'react';

type SkillItem = { name: string; logo: string; learning?: boolean };
type SkillGroup = { title: string; number: string; note: string; items: SkillItem[] };

const skills: SkillGroup[] = [
  {
    title: 'Linguagens & fundamentos',
    number: '01',
    note: 'Linguagens e tecnologias utilizadas na construção de interfaces, regras de negócio e aplicações.',
    items: [
      { name: 'Python', logo: '/tech-logos/python.svg' },
      { name: 'JavaScript', logo: '/tech-logos/javascript.svg' },
      { name: 'TypeScript', logo: '/tech-logos/typescript.svg' },
      { name: 'HTML5', logo: '/tech-logos/html5.svg' },
      { name: 'CSS3', logo: '/tech-logos/css3.svg' },
      { name: 'C#', logo: '/tech-logos/csharp.svg', learning: true },
    ],
  },
  {
    title: 'Frontend & interfaces',
    number: '02',
    note: 'Desenvolvimento de interfaces responsivas, componentes e experiências web.',
    items: [
      { name: 'React', logo: '/tech-logos/react.svg' },
      { name: 'Next.js', logo: '/tech-logos/nextjs.svg' },
      { name: 'Vite', logo: '/tech-logos/vite.svg' },
    ],
  },
  {
    title: 'Backend & APIs',
    number: '03',
    note: 'Serviços, regras de negócio, autenticação, autorização e integração entre sistemas.',
    items: [
      { name: 'FastAPI', logo: '/tech-logos/fastapi.svg' },
      { name: 'SQLAlchemy', logo: '/tech-logos/sqlalchemy.svg' },
      { name: 'Alembic', logo: '/tech-logos/alembic.svg' },
      { name: 'JWT', logo: '/tech-logos/jwt.svg' },
      { name: 'Stripe', logo: '/tech-logos/stripe.svg' },
    ],
  },
  {
    title: 'Dados, infraestrutura & qualidade',
    number: '04',
    note: 'Persistência de dados, ambientes reproduzíveis, mensageria e testes automatizados.',
    items: [
      { name: 'PostgreSQL', logo: '/tech-logos/postgresql.svg' },
      { name: 'SQLite', logo: '/tech-logos/sqlite.svg' },
      { name: 'Redis', logo: '/tech-logos/redis.svg' },
      { name: 'Docker', logo: '/tech-logos/docker.svg' },
      { name: 'Podman', logo: '/tech-logos/podman.svg' },
      { name: 'Apache Kafka', logo: '/tech-logos/apache-kafka.svg' },
      { name: 'Pytest', logo: '/tech-logos/pytest.svg' },
      { name: 'Git', logo: '/tech-logos/git.svg' },
      { name: 'GitHub', logo: '/tech-logos/github.svg' },
    ],
  },
];

const additionalProjects = [
  {
    number: '03',
    title: 'API To-Do List',
    description:
      'API REST para gerenciamento de tarefas, com operações CRUD, paginação, validação, prevenção de duplicidade, autenticação HTTP Basic e persistência em SQLite.',
    tags: ['Python', 'FastAPI', 'SQLite', 'HTTP Basic'],
    href: 'https://github.com/NewEraM/API_To-Do-List',
    link: 'Explorar repositório',
  },
  {
    number: '04',
    title: 'Interfaces e aplicações web',
    description:
      'Projetos práticos com interfaces React e JavaScript, filtros de produtos, componentes reutilizáveis, formulários, validações e atualização dinâmica da interface.',
    tags: ['React', 'JavaScript', 'Vite', 'HTML', 'CSS'],
    href: 'https://github.com/NewEraM?tab=repositories',
    link: 'Ver projetos no GitHub',
  },
];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="icon-arrow">
      <path d="M5 15 15 5M6 5h9v9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="social-icon" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.67.08-.67 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.2 3.25.91.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.28-2.61 5.22-5.1 5.5.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="social-icon" fill="currentColor">
      <path d="M20.45 2H3.55C2.7 2 2 2.67 2 3.5v17c0 .83.7 1.5 1.55 1.5h16.9c.85 0 1.55-.67 1.55-1.5v-17c0-.83-.7-1.5-1.55-1.5ZM8.1 18.9H5.15V9.4H8.1v9.5ZM6.62 8.1a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.28 10.8h-2.94v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.7V9.4h2.82v1.3h.04c.39-.75 1.35-1.54 2.78-1.54 2.97 0 3.56 1.95 3.56 4.48v5.26Z" />
    </svg>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header">
        <div className="header-inner shell">
          <a className="wordmark" href="#inicio" onClick={closeMenu} aria-label="Guilherme Muniz, início">
            Guilherme Muniz<span>.</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
            <a href="#sobre" onClick={closeMenu}>Sobre</a>
            <a href="#habilidades" onClick={closeMenu}>Tecnologias</a>
            <a href="#projetos" onClick={closeMenu}>Projetos</a>
            <a className="nav-contact" href="#contato" onClick={closeMenu}>Vamos conversar <ArrowUpRight /></a>
          </nav>
        </div>
      </header>

      <section className="hero shell" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> DESENVOLVIMENTO DE SOFTWARE · FULL STACK</div>
          <h1>Transformo ideias em <span>software</span> que resolve problemas reais.</h1>
          <p className="hero-lead">
            Sou Guilherme Muniz, desenvolvedor Full Stack. Construo interfaces web e aplicações, conectando
            experiência do usuário, APIs e dados com atenção à organização, segurança e confiabilidade.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">Conheça meu trabalho <ArrowUpRight /></a>
            <a className="button button-quiet" href="mailto:muniz_157@outlook.com">Entre em contato</a>
          </div>
          <div className="hero-socials" aria-label="Links profissionais">
            <a href="https://github.com/NewEraM" target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
            <span className="social-divider" />
            <a href="https://www.linkedin.com/in/guilherme-muniz-dev/" target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <div className="portrait-topline"><span>Guilherme Muniz / PORTFOLIO</span><span>2026</span></div>
            <img src="/images/guilherme-muniz.webp" alt="Retrato profissional de Guilherme Muniz" className="portrait" />
            <div className="portrait-caption">
              <div><span className="caption-label">FOCO ATUAL</span><strong>Full Stack · Software</strong></div>
              <span className="portrait-index">01 — 04</span>
            </div>
          </div>
          <div className="orbit orbit-a" aria-hidden="true" />
          <div className="orbit orbit-b" aria-hidden="true" />
          <div className="visual-stamp"><span>BUILD</span><span>WITH</span><strong>CARE.</strong></div>
        </div>
        <a href="#sobre" className="scroll-cue"><span /> ROLE PARA EXPLORAR</a>
      </section>

      <section className="intro-strip">
        <div className="shell strip-inner">
          <span>FRONTEND & INTERFACES</span><i />
          <span>BACKEND & APIs</span><i />
          <span>QUALIDADE & TESTES</span><i />
          <span>DESENVOLVIMENTO FULL STACK</span>
        </div>
      </section>

      <section className="section shell" id="sobre">
        <div className="section-heading">
          <span className="section-index">01 / SOBRE MIM</span>
          <h2>Curiosidade técnica.<br /><span>Entrega prática.</span></h2>
        </div>
        <div className="about-content">
          <p className="about-main">
            Gosto de entender o problema antes de escrever a solução. Minha atuação é Full Stack: trabalho na
            construção de interfaces e aplicações web, assim como na implementação de APIs, autenticação,
            autorização, persistência de dados e integração entre componentes.
          </p>
          <div className="about-detail">
            <p>
              Venho desenvolvendo projetos que conectam experiência de uso, lógica de negócio, banco de dados e
              interfaces web. No LabControl, por exemplo, trabalho em uma plataforma de gestão de laboratórios
              com frontend web, API, estrutura multi-instituição, segurança de acesso e controle de permissões.
            </p>
            <p>
              Também participei do desenvolvimento de um e-commerce real, com contribuição específica no backend
              e na integração do fluxo de pagamentos com Stripe. Estou aprofundando continuamente meus
              conhecimentos em engenharia de software, React, Next.js, TypeScript e C#.
            </p>
            <div className="about-footnote"><span>ATITUDE</span> Aprender, construir, testar e melhorar.</div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="habilidades">
        <div className="shell">
          <div className="section-heading section-heading-wide">
            <span className="section-index">02 / TECNOLOGIAS</span>
            <h2>Ferramentas para<br /><span>construir bem.</span></h2>
            <p className="heading-aside">Linguagens, bibliotecas e ferramentas aplicadas nos meus projetos, além das tecnologias que estou aprofundando.</p>
          </div>
          <div className="skill-grid">
            {skills.map((group) => (
              <article className="skill-card" key={group.number}>
                <div className="skill-card-top"><span>{group.number}</span><span className="plus-mark">+</span></div>
                <h3>{group.title}</h3>
                <p>{group.note}</p>
                <div className="tech-logo-grid">
                  {group.items.map((item) => (
                    <div className={`tech-logo-item${item.learning ? ' tech-learning' : ''}`} key={item.name} title={item.learning ? `${item.name} — em aprendizado` : item.name}>
                      <span className="tech-logo-frame"><span className="tech-logo-fallback">{item.name.slice(0, 2).toUpperCase()}</span><img src={item.logo} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }} /></span>
                      <span className="tech-logo-name">{item.name}</span>
                      {item.learning && <span className="tech-learning-label">EM APRENDIZADO</span>}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="skills-note"><span className="legend-dot legend-used" /> Tecnologias aplicadas em projetos <span className="legend-dot legend-learning" /> Em aprendizado ou aprofundamento</p>
        </div>
      </section>

      <section className="section projects-section shell" id="projetos">
        <div className="section-heading section-heading-wide">
          <span className="section-index">03 / PROJETOS EM DESTAQUE</span>
          <h2>Trabalho real.<br /><span>Problemas reais.</span></h2>
          <p className="heading-aside">Uma seleção de projetos que demonstra minha atuação Full Stack, da construção de interfaces à integração de serviços e dados.</p>
        </div>

        <article className="featured-project labcontrol-project">
          <div className="project-info">
            <div className="project-meta"><span>01 — PROJETO PRINCIPAL</span><span className="project-pill">EM DESENVOLVIMENTO</span></div>
            <h3>Lab<span>Control</span></h3>
            <p className="project-summary">
              Plataforma de gestão para laboratórios, projetada para organizar instituições, laboratórios,
              usuários e permissões em uma arquitetura preparada para crescer.
            </p>
            <div className="project-highlights">
              <div><strong>Autenticação</strong><span>JWT + Argon2id</span></div>
              <div><strong>Autorização</strong><span>RBAC + permissões</span></div>
              <div><strong>Persistência</strong><span>PostgreSQL + SQLAlchemy</span></div>
              <div><strong>Aplicação</strong><span>Frontend + API</span></div>
            </div>
            <div className="project-tags"><span>Next.js</span><span>React</span><span>TypeScript</span><span>Python</span><span>FastAPI</span><span>PostgreSQL</span><span>Docker</span><span>Pytest</span></div>
            <a className="text-link" href="https://github.com/NewEraM/sistema-laboratorios" target="_blank" rel="noreferrer">Ver repositório no GitHub <ArrowUpRight /></a>
          </div>
          <div className="lab-visual" aria-label="Representação visual da arquitetura do LabControl">
            <div className="terminal-window">
              <div className="terminal-bar"><span /><span /><span /><small>labcontrol / security.py</small></div>
              <div className="terminal-code">
                <div><b>01</b><span className="code-purple">class</span> <span className="code-green">AccessControl</span>:</div>
                <div><b>02</b>  <span className="code-purple">def</span> <span className="code-blue">authorize</span>(user, permission):</div>
                <div><b>03</b>    membership = get_membership(user)</div>
                <div><b>04</b>    <span className="code-purple">if not</span> membership.is_active:</div>
                <div><b>05</b>      <span className="code-purple">return</span> <span className="code-orange">False</span></div>
                <div><b>06</b>    <span className="code-purple">return</span> has_permission(</div>
                <div><b>07</b>      membership, permission</div>
                <div><b>08</b>    )</div>
                <div className="terminal-gap"><b>09</b> <span className="code-comment"># validated with automated tests</span></div>
                <div><b>10</b> <span className="code-green">✓ authorized / denied / inactive</span></div>
              </div>
              <div className="terminal-footer"><span>PYTHON</span><span>UTF-8</span><span>SECURE BY DESIGN</span></div>
            </div>
            <div className="lab-stats">
              <div><strong>50</strong><span>permissões cadastradas</span></div>
              <div><strong>05</strong><span>papéis-base de sistema</span></div>
              <div><strong>03</strong><span>cenários de autorização validados</span></div>
            </div>
          </div>
        </article>

        <article className="featured-project ryders-project">
          <div className="ryders-visual">
            <a
              className="ryders-screenshot-link"
              href="https://ryderszone.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir o site oficial da Ryderszone em uma nova aba"
            >
              <img
                src="/images/ryderszone-site.webp"
                alt="Captura da página inicial da Ryderszone, mostrando a campanha ANTI-BUREAUCRACY // 001 e os bonés da coleção."
                className="ryders-site-screenshot"
                loading="lazy"
              />
            </a>
            <div className="ryders-screenshot-caption">
              <span>RYDERSZONE.COM / DROP 001</span>
              <span>VISUAL DO SITE</span>
            </div>
            <div className="integration-chip"><span className="integration-dot" /> STRIPE CHECKOUT FLOW</div>
          </div>
          <div className="project-info">
            <div className="project-meta"><span>02 — COLABORAÇÃO</span><span className="project-pill project-pill-light">E-COMMERCE</span></div>
            <h3>Ryderszone <span>Streetwear</span></h3>
            <p className="project-summary">
              Participação no desenvolvimento backend de uma loja online de streetwear. Minha contribuição
              foi voltada à integração do fluxo de pagamentos com Stripe e às etapas de retorno do checkout.
            </p>
            <div className="project-highlights">
              <div><strong>Atuação</strong><span>Desenvolvimento backend</span></div>
              <div><strong>Integração</strong><span>Stripe Checkout</span></div>
              <div><strong>Fluxo</strong><span>Sucesso e cancelamento</span></div>
            </div>
            <div className="project-tags"><span>Backend</span><span>Stripe</span><span>E-commerce</span><span>Integração de pagamentos</span></div>
            <a className="text-link" href="https://ryderszone.com/" target="_blank" rel="noreferrer">Visitar loja oficial <ArrowUpRight /></a>
            <p className="contribution-note">Contribuição individual: backend. O projeto completo foi desenvolvido em colaboração.</p>
          </div>
        </article>

        <div className="more-projects-heading"><span>OUTROS PROJETOS PRÁTICOS</span><i /></div>
        <div className="more-projects-grid">
          {additionalProjects.map((project) => (
            <article className="mini-project" key={project.number}>
              <div className="mini-project-number">{project.number} <ArrowUpRight /></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a className="text-link" href={project.href} target="_blank" rel="noreferrer">{project.link} <ArrowUpRight /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-section" id="contato">
        <div className="shell closing-inner">
          <span className="section-index">04 / CONTATO</span>
          <p className="closing-kicker">TEM UM PROJETO OU UMA OPORTUNIDADE?</p>
          <h2>Vamos construir<br /><span>algo relevante.</span></h2>
          <a className="email-link" href="mailto:muniz_157@outlook.com">muniz_157@outlook.com <ArrowUpRight /></a>
          <div className="closing-bottom">
            <div className="closing-socials">
              <a href="https://github.com/NewEraM" target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
              <a href="https://www.linkedin.com/in/guilherme-muniz-dev/" target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
            </div>
            <a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner"><span>© 2026 GUILHERME MUNIZ</span><span>DESENVOLVIDO COM NEXT.JS · REACT · TYPESCRIPT</span><span>BRASIL</span></div>
      </footer>
    </main>
  );
}

