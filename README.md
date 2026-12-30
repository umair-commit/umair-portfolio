# Umair Malik — Full-Stack AI Engineer Portfolio

Personal portfolio website for **Umair Malik**, a **Full-Stack AI Engineer** based in Islamabad, Pakistan (originally from Mianwali), focused on building reliable web applications and production AI systems.

## Overview

This portfolio showcases my experience, education, certifications, technical skills, and featured full-stack & AI engineering projects in a clean, responsive React application.

### Sections

- **Home**: Introduction, core engineering focus, and social links
- **Education**: BS in Information Technology (University of Mianwali) and certifications
- **Experience**: Work history and internships across Full-Stack, MERN, and AI engineering
- **Projects**: 10 featured Full-Stack, AI/RAG, SaaS, and DevOps projects
- **Contact & Resume**: Direct contact details, location, and resume viewer

## Tech Stack

- **Frontend**: React, Next.js, TypeScript, Tailwind CSS, Styled Components
- **Backend**: NestJS, Node.js, Express.js, FastAPI, Python
- **Databases**: PostgreSQL (`pgvector`, Prisma ORM), MongoDB, MySQL, Redis
- **AI & Workflows**: LLMs, Retrieval-Augmented Generation (RAG), Agentic Workflows
- **Cloud & DevOps**: AWS (S3, EC2, RDS), Docker, Cloudflare, GitHub Actions, CI/CD

## Featured Projects

1. **RAG AI Assistant – Document Intelligence Platform**: Production RAG platform for context-aware Q&A over uploaded PDFs combining semantic vector search (`pgvector`), BM25 keyword search, Reciprocal Rank Fusion, FastAPI SSE streaming, and a Next.js frontend with page-level citations.
2. **AI SaaS CRM & Lead Intelligence Platform**: Multi-tenant AI-powered CRM SaaS with automated lead scoring, email/ticket summarization, pipeline analytics, RBAC, and webhook integrations built on Next.js, NestJS, PostgreSQL, and Redis.
3. **Agentic Workflow & Support Automation Engine**: Tool-calling agentic backend in Python and FastAPI for multi-step customer support triage, structured data extraction, and human-in-the-loop approvals with AWS S3 artifact storage.
4. **Multi-Tenant E-Commerce Platform**: Modular-monolith architecture built with NestJS, Next.js, Prisma ORM, PostgreSQL, Redis caching, JWT auth, and RBAC.
5. **Bless Night – Bilingual Furniture E-Commerce**: Live bilingual (Arabic/English) e-commerce platform with Next.js, MongoDB, Urway payment processing, Flow courier logistics, and a custom CMS.

## Project Structure

```text
├── public/                 # Static assets, favicon, and index.html
├── src/
│   ├── assets/             # Images, icons, and fonts
│   ├── components/         # Reusable UI components (Header, Footer, Cards, Loader)
│   ├── containers/         # Page section containers and routing
│   ├── pages/              # Home, Education, Experience, Projects, Contact, Resume
│   ├── shared/opensource/  # Project data (projects.json)
│   └── portfolio.js        # Central portfolio configuration
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm

### Local Development

```bash
npm install
npm start
```

Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
```

Builds the optimized production bundle into the `build/` directory.

## Contact

- **Location**: Islamabad, Pakistan
- **Email**: [um83414@gmail.com](mailto:um83414@gmail.com)
- **Phone**: +92 307 6699182
- **LinkedIn**: [linkedin.com/in/umair-malik-301773260](https://www.linkedin.com/in/umair-malik-301773260/)
- **GitHub**: [github.com/umair-commit](https://github.com/umair-commit)
