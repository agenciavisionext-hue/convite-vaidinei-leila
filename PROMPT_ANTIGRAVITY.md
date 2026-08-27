# PROMPT PARA O ANTIGRAVITY IDE — CONVITE DIGITAL DE CASAMENTO

Você vai criar uma **prévia completa e funcional de um site de convite digital de casamento** para **Vaidinei & Leila**.

O projeto deve parecer um convite real e pronto para apresentação aos noivos, mesmo que alguns dados ainda sejam provisórios. Estruture tudo para que nome, data, horário, endereço, prazo do RSVP e links possam ser trocados depois em **um único arquivo de configuração**, sem precisar editar vários componentes.

---

## 1. PRIMEIRO: LEIA E USE OS ASSETS JÁ PREPARADOS

Antes de programar, leia:

- `README_ASSETS.md`
- `assets-manifest.json`

As mídias estão em:

`/public/assets/casamento-vaidinei-leila/`

Arquivos:

- `01-hero-capa-salao-elegante.jpg`
- `02-detalhe-mesa-floral.jpg`
- `03-galeria-piscina-deck.jpg`
- `04-galeria-lounge-externo.jpg`
- `05-galeria-espaco-gourmet.jpg`
- `06-local-fachada-cellebration.jpg`
- `07-galeria-salao-mesas.jpg`
- `08-video-tour-local.mp4`

**Não renomeie esses arquivos.** Use cada um no papel indicado pelo manifesto e pelo README.

Não procure imagens externas e não substitua as mídias fornecidas por banco de imagens.

---

## 2. OBJETIVO DO SITE

Criar um site de uma página, leve, bonito, simples e intuitivo, principalmente para quem abrir pelo WhatsApp no celular.

O visitante deve conseguir, sem se perder:

1. entender imediatamente que é o casamento de Vaidinei & Leila;
2. ver data e horário;
3. conhecer o local por fotos e vídeo;
4. ver o endereço no mapa;
5. tocar em “Traçar rota” e abrir o Google Maps;
6. confirmar ou informar que não poderá comparecer;
7. receber uma mensagem clara de confirmação após enviar o formulário.

O design deve ser elegante, romântico e contemporâneo, mas **sem excesso de elementos, ornamentos ou animações**.

---

## 3. STACK E ORGANIZAÇÃO

Se o diretório ainda estiver vazio, crie um projeto moderno com **React + Vite + TypeScript**.

Pode usar CSS próprio ou Tailwind, desde que o resultado final fique limpo e de fácil manutenção.

Estruture componentes reutilizáveis, mas não complique a arquitetura desnecessariamente.

Crie um arquivo central, por exemplo:

`src/config/event.ts`

Nele devem ficar TODOS os dados editáveis do evento:

- nomes dos noivos;
- data ISO;
- data por extenso;
- horário;
- prazo de confirmação;
- nome do local;
- endereço;
- cidade/UF;
- URL do Google Maps;
- URL para traçar rota;
- texto principal;
- mensagem dos noivos;
- telefone de contato, se houver;
- textos do rodapé.

Nenhum dado principal do evento deve ficar espalhado/hardcoded em vários componentes.

---

## 4. DADOS PROVISÓRIOS PARA A PRÉVIA

Use na primeira versão:

- **Noivos:** Vaidinei & Leila
- **Data provisória:** 20 de dezembro de 2026
- **Horário provisório:** 19h30
- **Prazo provisório para RSVP:** 10 de dezembro de 2026
- **Local:** Cellebration Festas & Eventos
- **Cidade:** Porto Velho - RO
- **Endereço provisório:** Rua das Acácias, 1500 - Porto Velho - RO

Marque claramente no arquivo de configuração, através de comentários, que data, horário e endereço são placeholders da prévia e serão substituídos quando os noivos enviarem os dados definitivos.

Mensagem principal:

> “Com alegria, convidamos você para celebrar o nosso casamento.”

Mensagem dos noivos:

> “Chegou o momento de celebrar o amor e tudo o que construímos juntos. Será uma alegria imensa compartilhar esse dia tão especial com pessoas queridas como você.”

Mensagem final:

> “Esperamos você para celebrar conosco este momento inesquecível.”

---

## 5. IDENTIDADE VISUAL

Criar um visual elegante e leve inspirado nas próprias fotos do espaço.

Paleta sugerida:

- off-white / creme como fundo principal;
- branco quente;
- verde oliva ou verde escuro suave em detalhes;
- dourado/champagne muito discreto em linhas, ícones ou pequenos destaques;
- texto principal em grafite/marrom bem escuro.

Evitar dourado chamativo, brilhos excessivos e fundo totalmente preto.

Tipografia:

- fonte serifada ou script elegante APENAS nos nomes “Vaidinei & Leila” e pequenos títulos especiais;
- fonte limpa e muito legível no restante do site;
- usar fontes web confiáveis e com fallback.

O site precisa ser bonito no desktop, mas o **mobile é prioridade absoluta**.

---

## 6. ESTRUTURA EXATA DA PÁGINA

### 6.1 HERO / CAPA

Usar:

`/assets/casamento-vaidinei-leila/01-hero-capa-salao-elegante.jpg`

Como imagem de fundo principal.

Aplicar overlay elegante para texto ficar legível sem esconder completamente a foto.

Exibir:

- pequeno texto: “Nosso casamento”;
- grande destaque: **Vaidinei & Leila**;
- frase: “Com alegria, convidamos você para celebrar o nosso casamento.”;
- data resumida: “20 • 12 • 2026”;
- horário: “19h30”;
- botão primário: **Confirmar presença**;
- botão secundário: **Ver local**.

Os botões devem rolar suavemente para as respectivas seções.

No mobile, o hero deve ocupar aproximadamente a primeira tela e manter ótimo enquadramento da imagem.

---

### 6.2 FRASE / MENSAGEM DOS NOIVOS

Criar uma seção leve e respirada.

Usar `02-detalhe-mesa-floral.jpg` como imagem editorial, ao lado ou intercalada com o texto.

Título sugerido:

**“Um dia para guardar para sempre”**

Mostrar a mensagem dos noivos.

Adicionar pequenos elementos decorativos discretos, como linha fina ou monograma textual “V & L”, sem poluir.

---

### 6.3 DATA + CONTAGEM REGRESSIVA

Criar seção com:

- “20 de dezembro de 2026”;
- “19h30”;
- contagem regressiva real em dias, horas, minutos e segundos usando a data definida no config;
- se a data já tiver passado, trocar automaticamente a contagem por uma mensagem apropriada, sem valores negativos.

Adicionar um botão discreto **“Adicionar ao calendário”**, gerando um arquivo `.ics` ou link compatível, usando os dados do config.

---

### 6.4 CONHEÇA O LOCAL — VÍDEO

Título:

**“Conheça o local da nossa celebração”**

Inserir:

`08-video-tour-local.mp4`

Regras do vídeo:

- formato vertical;
- centralizado em um frame/card elegante;
- `controls` habilitado;
- `playsInline`;
- NÃO iniciar com som automaticamente;
- NÃO obrigar autoplay;
- `preload="metadata"`;
- poster usando `05-galeria-espaco-gourmet.jpg` ou `03-galeria-piscina-deck.jpg`;
- no desktop, não esticar o vídeo horizontalmente;
- manter proporção original.

Abaixo ou ao lado, inserir texto curto:

“Preparamos tudo para receber você com carinho. Veja um pouco do espaço onde vamos celebrar este momento.”

---

### 6.5 GALERIA DO ESPAÇO

Criar uma galeria bonita, simples e responsiva, usando:

- `03-galeria-piscina-deck.jpg`
- `04-galeria-lounge-externo.jpg`
- `05-galeria-espaco-gourmet.jpg`
- `07-galeria-salao-mesas.jpg`
- opcionalmente `02-detalhe-mesa-floral.jpg` como detalhe final, sem repetição excessiva.

Pode usar grid/masonry leve.

Ao tocar numa foto, permitir visualização ampliada em lightbox/modal simples.

Não usar carrossel pesado nem bibliotecas grandes se não forem necessárias.

Todas as imagens fora da primeira dobra devem usar lazy loading.

---

### 6.6 LOCAL DO CASAMENTO + MAPA

Criar uma seção muito clara, porque ela é funcional.

Usar:

`06-local-fachada-cellebration.jpg`

Mostrar:

- **Cellebration Festas & Eventos**;
- Rua das Acácias, 1500 - Porto Velho - RO;
- 20 de dezembro de 2026;
- 19h30.

Ao lado ou abaixo, exibir um mapa incorporado do Google Maps, responsivo, com bordas arredondadas discretas.

Como o endereço é provisório, construir a URL do mapa a partir dos dados do `event.ts`, de modo que depois seja fácil substituir.

Adicionar botão grande e muito fácil de tocar:

**“Traçar rota no Google Maps”**

O botão deve abrir em nova aba/app através de:

`https://www.google.com/maps/dir/?api=1&destination=...`

com o endereço corretamente codificado.

Adicionar ícone de localização, mas manter o visual simples.

---

## 7. RSVP — CONFIRMAÇÃO DE PRESENÇA

Título:

**“Confirme sua presença”**

Texto:

“Para nos ajudar a preparar tudo com carinho, confirme sua presença até 10 de dezembro de 2026.”

Campos:

1. Nome completo — obrigatório
2. WhatsApp — obrigatório
3. E-mail — opcional
4. Pergunta: “Você estará conosco?” — obrigatório
   - “Sim, estarei presente”
   - “Infelizmente não poderei ir”
5. Quantidade total de pessoas — obrigatório somente se a resposta for sim
6. Nomes dos acompanhantes — mostrar somente se quantidade > 1
7. Observações — opcional
8. Checkbox obrigatório de ciência simples sobre uso dos dados apenas para organização do evento

Se “não poderei ir” for selecionado, ocultar quantidade e acompanhantes.

### Validação

- validar campos no frontend;
- máscara amigável para WhatsApp brasileiro;
- impedir quantidade menor que 1 quando presença = sim;
- mensagens de erro simples, próximas ao campo;
- botão deve mostrar estado de envio e evitar clique duplicado.

### Após sucesso

Mostrar uma confirmação elegante sem recarregar a página.

Se confirmou presença:

**“Presença confirmada! Ficamos muito felizes em celebrar este momento com você. 💛”**

Se informou ausência:

**“Recebemos sua resposta. Obrigado por nos avisar e por fazer parte da nossa história.”**

---

## 8. SUPABASE

Preparar integração real com Supabase.

Usar apenas variáveis públicas do frontend:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Nunca colocar service role key no frontend.

Criar:

- `src/lib/supabase.ts`
- `.env.example`
- `supabase/schema.sql`

Tabela:

`rsvp_confirmacoes`

Colunas sugeridas:

- `id uuid primary key default gen_random_uuid()`
- `nome text not null`
- `whatsapp text not null`
- `email text null`
- `vai_comparecer boolean not null`
- `quantidade_pessoas integer null`
- `acompanhantes text[] null`
- `observacoes text null`
- `consentimento boolean not null default false`
- `created_at timestamptz not null default now()`

Adicionar check constraint coerente para quantidade quando `vai_comparecer = true`.

### RLS

Ativar Row Level Security.

Permitir ao visitante anônimo **somente INSERT** na tabela, e não SELECT/UPDATE/DELETE.

O objetivo é que as confirmações sejam vistas/exportadas pelos responsáveis através do painel autenticado do Supabase, e não publicamente no site.

Criar política mínima e segura para insert.

### Modo de prévia sem credenciais

Se as variáveis Supabase ainda não estiverem configuradas:

- o site deve continuar renderizando normalmente;
- o formulário pode entrar em um **modo de demonstração explícito apenas em desenvolvimento**, salvando temporariamente no `localStorage` para teste visual;
- imprimir no console um aviso claro de que o Supabase ainda não está conectado;
- nunca fingir em produção que um RSVP foi persistido se a integração estiver ausente.

Documentar em README como conectar o Supabase definitivamente.

---

## 9. RODAPÉ

Criar rodapé limpo com:

- “Vaidinei & Leila”;
- “20.12.2026”;
- mensagem: “Esperamos você para celebrar conosco este momento inesquecível.”
- pequeno texto: “Feito com carinho para o nosso grande dia.”

Não colocar links desnecessários.

---

## 10. NAVEGAÇÃO E EXPERIÊNCIA

No topo, pode existir uma navegação discreta com âncoras:

- Início
- O casamento
- Local
- Confirmar presença

No celular, não precisa de menu complexo; prefira uma solução simples.

Adicionar um botão flutuante discreto de **“Confirmar presença”** no mobile após o usuário sair do hero, desde que não atrapalhe a leitura.

Usar rolagem suave.

Não usar pop-ups de entrada.

---

## 11. RESPONSIVIDADE

Testar pelo menos:

- 360px
- 390px
- 430px
- 768px
- 1024px
- 1440px

Garantir:

- nenhum texto cortado;
- nenhum overflow horizontal;
- botões com área de toque confortável;
- vídeo sem estourar largura;
- mapa responsivo;
- hero bem enquadrado;
- formulário muito confortável em celular.

---

## 12. ACESSIBILIDADE E QUALIDADE

- HTML semântico;
- labels reais nos campos;
- alt text descritivo nas imagens;
- foco visível no teclado;
- contraste suficiente;
- respeitar `prefers-reduced-motion`;
- não depender somente de cor para indicar erro/sucesso;
- usar ícones com rótulos acessíveis quando necessário.

---

## 13. PERFORMANCE

- evitar bibliotecas pesadas sem necessidade;
- lazy loading das imagens abaixo da primeira dobra;
- usar tamanhos responsivos e `object-fit` corretamente;
- vídeo com `preload="metadata"`;
- não carregar o vídeo inteiro antes da interação do usuário;
- evitar animações que prejudiquem aparelhos simples;
- meta tags e favicon simples;
- definir título da página: `Vaidinei & Leila | Nosso Casamento`;
- meta description adequada para compartilhamento.

Criar também Open Graph básico. Para `og:image`, pode usar a imagem do hero inicialmente.

---

## 14. PÁGINA DE COMPARTILHAMENTO / WHATSAPP

O site será enviado principalmente por WhatsApp.

Garantir:

- título bonito na aba;
- `og:title`: “Vaidinei & Leila — Nosso Casamento”;
- `og:description`: “Você é nosso convidado para celebrar este momento especial conosco.”;
- `og:image` apontando para a imagem do hero;
- layout totalmente utilizável dentro do navegador interno do WhatsApp.

---

## 15. README DO PROJETO

Criar `README.md` explicando de forma prática:

1. como rodar localmente;
2. onde alterar nome/data/horário/endereço;
3. como configurar Supabase;
4. como executar `supabase/schema.sql`;
5. onde ficam as imagens e o vídeo;
6. como trocar o endereço do Google Maps;
7. como publicar na Vercel;
8. quais variáveis colocar na Vercel.

---

## 16. VERIFICAÇÃO FINAL OBRIGATÓRIA

Antes de encerrar:

1. rode build de produção;
2. corrija todos os erros TypeScript/build;
3. verifique os caminhos dos 8 assets;
4. confirme que nenhuma imagem quebrada aparece;
5. confirme que o vídeo toca;
6. confirme que o botão “Traçar rota” gera URL válida;
7. confirme que âncoras do hero funcionam;
8. teste validação do RSVP;
9. teste estado “sim” e estado “não”;
10. valide comportamento quando Supabase está ausente;
11. valide layout mobile e desktop;
12. não encerrar com TODOs críticos ou componentes vazios.

Ao final, entregue um resumo curto com:

- o que foi criado;
- arquivos principais;
- onde trocar os dados provisórios;
- como conectar o Supabase;
- como rodar e publicar.

A prioridade é uma **prévia realmente apresentável aos noivos**, e não apenas um esqueleto técnico.
