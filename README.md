<p align="center">
  <img src="./banner.jpg" alt="DEVGEM: Do Zero ao Deploy Inteligente no GCP — DevFest 2026 Brasília" width="100%" />
</p>

<h1 align="center">DEVGEM: Do Zero ao Deploy Inteligente no GCP</h1>

<p align="center">
  Oficina prática ministrada no <strong>DevFest 2026 Brasília (GDG Brasília)</strong> — do primeiro deploy manual na nuvem do Google à orquestração com agentes de IA usando <strong>Maestri</strong> e <strong>Gemini CLI</strong>.
</p>

<p align="center">
  <a href="https://mickeiascharles.github.io/DEVGEM/" target="_blank">
    <img src="https://img.shields.io/badge/Acessar_Site_da_Oficina-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Acessar Site da Oficina" />
  </a>
  <a href="./slide_de_apresentacao.pdf" target="_blank">
    <img src="https://img.shields.io/badge/Slides_da_Oficina_(PDF)-EA4335?style=for-the-badge&logo=adobeacrobatreader&logoColor=white" alt="Slides da Oficina" />
  </a>
  <a href="https://console.firebase.google.com/" target="_blank">
    <img src="https://img.shields.io/badge/Firebase_Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase Hosting" />
  </a>
  <a href="https://themaestri.app" target="_blank">
    <img src="https://img.shields.io/badge/Maestri_Orquestra%C3%A7%C3%A3o-34A853?style=for-the-badge&logo=gnubash&logoColor=white" alt="Maestri" />
  </a>
</p>

---

## Sobre a Oficina

Na oficina **DEVGEM: Do Zero ao Deploy Inteligente no GCP**, você aprende na prática como publicar uma aplicação real no ecossistema do **Google Cloud (GCP + Firebase Hosting)** de forma simples, gratuita (Plano Spark, sem cartão de crédito) e introdutória.

A jornada é dividida em duas etapas:
1. **Parte 1 — Deploy Manual na Nuvem:** criação do projeto no Firebase/GCP, configuração do ambiente local e publicação de versões diretamente pela linha de comando (`firebase deploy`).
2. **Parte 2 — Deploy Inteligente com IA:** evolução do fluxo usando **Maestri** e **Gemini CLI** para orquestrar agentes autônomos (**Revisor** e **Deployer**) que validam arquivos, atualizam a aplicação e executam o deploy com aprovação humana.

---

## Estrutura do Repositório

| Arquivo / Pasta | Descrição |
| :--- | :--- |
| `index.html` | Página de demonstração (*"Pronto, seu site está no ar!"*) utilizada pelos alunos para os deploys práticos. |
| `firebase.json` | Configuração do Firebase Hosting (ignora arquivos internos e pastas extras para um deploy limpo e rápido). |
| `GEMINI.md` | Arquivo de contexto, regras de segurança e comando oficial lido pelos agentes de IA na Parte 2. |
| `SITE/` | Código-fonte do **site-relatório oficial da oficina**, publicado automaticamente no GitHub Pages. |
| `.github/workflows/` | Pipeline de deploy automático da pasta `SITE/` para o GitHub Pages. |
| `slide_de_apresentacao.pdf` | Slides completos apresentados durante o DevFest 2026 Brasília. |
| `Dockerfile` | Arquivo de referência de containerização abordado na parte conceitual sobre nuvem. |
| `banner.jpg` | Capa oficial da oficina utilizada neste README. |

---

## Guia Rápido para os Alunos

### 1. Clonar o repositório
```bash
git clone https://github.com/mickeiascharles/DEVGEM.git
cd DEVGEM
```

### 2. Instalar e autenticar as CLIs
```bash
npm install -g firebase-tools @google/gemini-cli
firebase login
gemini
```
> **Dica:** Caso o computador do laboratório bloqueie instalações globais (`-g`), utilize `npx firebase-tools` e `npx @google/gemini-cli`.

### 3. Configurar o seu Projeto
1. Crie um projeto gratuito em [console.firebase.google.com](https://console.firebase.google.com/) e anote o **ID do projeto**.
2. Abra o arquivo `GEMINI.md` e substitua `SEU_PROJECT_ID` pelo ID exato do seu projeto.

### 4. Fazer o Deploy Manual (Parte 1)
```bash
firebase deploy --only hosting --project SEU_PROJECT_ID
```

### 5. Orquestrar com IA no Maestri (Parte 2)
Abra o **Maestri** apontando para a pasta `DEVGEM`, conecte os terminais **Revisor** → **Deployer** → **Nota (`Status do deploy`)** rodando `gemini` e acompanhe a atualização automática da sua aplicação com aprovação humana.

---

## Instrutor

**Mickeias Charles** — Arquiteto de Software e Inteligência Artificial (Instituto Eldorado / UnB)

<p align="left">
  <a href="https://mickeiascharles.com" target="_blank">
    <img src="https://img.shields.io/badge/Portf%C3%B3lio-1A1A1A?style=flat-square&logo=vercel&logoColor=white" alt="Portfólio" />
  </a>
  <a href="https://linkedin.com/in/mickeiascharles" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://github.com/mickeiascharles" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="mailto:contatomickeias@gmail.com">
    <img src="https://img.shields.io/badge/E--mail-EA4335?style=flat-square&logo=gmail&logoColor=white" alt="E-mail" />
  </a>
</p>
