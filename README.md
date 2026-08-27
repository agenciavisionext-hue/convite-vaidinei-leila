# Convite Digital de Casamento — Vaidinei & Leila 💍

Site de convite digital de casamento elegante, responsivo e interativo para **Vaidinei & Leila**, otimizado para dispositivos móveis (especialmente visualização via WhatsApp) e computadores.

---

## 🌟 Recursos e Funcionalidades

- **Capa / Hero Elegante:** Foto de destaque do salão com overlay sofisticado, nomes dos noivos, data, horário e botões de ação rápida.
- **Mensagem dos Noivos:** Seção editorial com mensagem de carinho, foto de detalhe floral e monograma *V & L*.
- **Contagem Regressiva em Tempo Real:** Dias, horas, minutos e segundos ao vivo, com tratamento automático para o dia do evento.
- **Integração com Calendário:** Botão para salvar evento direto no **Google Agenda** ou baixar arquivo **.ics** (Apple Calendar, Outlook).
- **Tour em Vídeo:** Apresentação vertical do espaço com poster, controles nativos e carregamento otimizado.
- **Galeria de Fotos com Lightbox:** Grid harmonioso das áreas do espaço com visualizador em alta resolução e navegação interativa.
- **Localização e Mapa:** Foto da fachada, endereço completo, mapa interativo incorporado e botão touch-friendly **“Traçar rota no Google Maps”**.
- **RSVP Inteligente (Confirmação de Presença):**
  - Validação frontend em tempo real com máscara de WhatsApp `(99) 99999-9999`.
  - Opção de presença (*Sim* / *Não*).
  - Controle de quantidade de pessoas e campos dinâmicos para nomes dos acompanhantes.
  - Checkbox de consentimento para privacidade.
  - Tela de confirmação e agradecimento personalizada sem recarregar a página + efeito de confetes.
  - Integração pronta com **Supabase** e modo de demonstração local automático.
- **Mobile-first & WhatsApp Ready:** Metatags Open Graph configuradas para preview com imagem no compartilhamento via WhatsApp.

---

## 📁 Onde alterar os Dados Provisórios (Data, Endereço, Nomes)

Todos os dados do evento estão centralizados em um **único arquivo**:

👉 **`src/config/event.ts`**

Para atualizar os dados definitivos do casamento:
1. Abra `src/config/event.ts`.
2. Altere os campos desejados:
   - `dateTime.targetIso`: Data e hora em formato ISO (ex: `'2026-12-20T19:30:00-04:00'`).
   - `dateTime.dateFormatted`: Data por extenso (ex: `'20 de dezembro de 2026'`).
   - `dateTime.timeFormatted`: Horário (ex: `'19h30'`).
   - `dateTime.rsvpDeadline`: Data limite para confirmação (ex: `'10 de dezembro de 2026'`).
   - `venue.name`: Nome do local.
   - `venue.address`: Endereço (rua e número).
   - `venue.city` e `venue.state`: Cidade e UF.
   - `messages`: Textos do hero, mensagem dos noivos e mensagens de confirmação.

> 💡 **Nota:** As URLs do mapa do Google e de "Traçar rota" são geradas automaticamente a partir do endereço configurado no `event.ts`!

---

## 🖼️ Mídias e Assets Locais

As imagens e vídeos do evento estão localizados em:
`public/assets/casamento-vaidinei-leila/`

| Arquivo | Função no Site |
| :--- | :--- |
| `01-hero-capa-salao-elegante.jpg` | Imagem de fundo principal da Capa / Hero |
| `02-detalhe-mesa-floral.jpg` | Foto editorial da seção "Mensagem dos Noivos" & detalhe |
| `03-galeria-piscina-deck.jpg` | Foto de destaque da área externa / piscina |
| `04-galeria-lounge-externo.jpg` | Foto do lounge externo |
| `05-galeria-espaco-gourmet.jpg` | Foto da área gourmet & poster do vídeo |
| `06-local-fachada-cellebration.jpg` | Foto da fachada na seção de Localização |
| `07-galeria-salao-mesas.jpg` | Foto vertical do salão de festas |
| `08-video-tour-local.mp4` | Vídeo do tour pelo espaço |

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm

### Passo a passo
1. Clone ou acesse a pasta do projeto:
   ```bash
   cd convite_vaidinei_leila_antigravity
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Acesse no navegador:
   `http://localhost:5173/`

5. Para testar o build de produção localmente:
   ```bash
   npm run build
   npm run preview
   ```

---

## 🗄️ Como Configurar o Supabase para o RSVP

O projeto já possui a integração completa com o Supabase. Enquanto as credenciais não forem fornecidas, o formulário opera em **modo de demonstração local**, salvando as respostas temporariamente no `localStorage`.

### 1. Criar projeto no Supabase
1. Acesse [supabase.com](https://supabase.com) e crie um novo projeto gratuito.

### 2. Executar o Script SQL
1. No painel do Supabase, vá em **SQL Editor** (no menu lateral).
2. Abra o arquivo `supabase/schema.sql` deste projeto.
3. Copie todo o conteúdo, cole no editor SQL do Supabase e clique em **Run**.
4. Este script irá:
   - Criar a tabela `rsvp_confirmacoes`.
   - Aplicar as restrições de validação.
   - Ativar o **Row Level Security (RLS)** permitindo apenas `INSERT` anônimo (garantindo que visitantes nunca possam visualizar as respostas de outros convidados).

### 3. Configurar as Variáveis de Ambiente
1. Copie o arquivo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```
2. No Supabase, vá em **Project Settings > API**.
3. Copie a **Project URL** e a **anon / public key** e preencha o `.env`:
   ```env
   VITE_SUPABASE_URL=https://seu-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...sua-chave-anon...
   ```
4. Reinicie o servidor (`npm run dev`). As confirmações agora serão gravadas em tempo real na tabela `rsvp_confirmacoes`.

---

## ☁️ Como Publicar na Vercel

1. Envie o código para o GitHub/GitLab.
2. Acesse [vercel.com](https://vercel.com) e importe o repositório.
3. Em **Environment Variables**, adicione as mesmas chaves:
   - `VITE_SUPABASE_URL`: sua URL do Supabase
   - `VITE_SUPABASE_ANON_KEY`: sua anon key do Supabase
4. Clique em **Deploy**.
5. O site estará online com HTTPS gratuito e pronto para ser compartilhado via WhatsApp!
