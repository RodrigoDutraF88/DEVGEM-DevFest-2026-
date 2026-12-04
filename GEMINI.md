# GEMINI.md — Contexto e Regras do Projeto DEVGEM

## Sobre o Projeto
Este repositório contém o site estático da oficina **DEVGEM: Do Zero ao Deploy Inteligente no GCP** (DevFest 2026 Brasília).
O site é publicado no **Firebase Hosting** (ecossistema Google Cloud, Plano Spark gratuito).

## Configurações do Ambiente
- **ID do Projeto (GCP / Firebase):** `SEU_PROJECT_ID` *(substitua pelo ID real criado no console do Firebase)*
- **Serviço de Hospedagem:** Firebase Hosting
- **Diretório público:** `.` (raiz do repositório, contendo `index.html`)
- **Arquivo de configuração:** `firebase.json`

## Estrutura Esperada
- `index.html`: Página principal do site.
- `firebase.json`: Configuração do Firebase Hosting ignorando arquivos internos (`GEMINI.md`, `Dockerfile`, `firebase.json`, arquivos ocultos).

## Comando Oficial de Deploy
Sempre utilize exatamente este comando para publicar alterações:
```bash
firebase deploy --only hosting --project SEU_PROJECT_ID
