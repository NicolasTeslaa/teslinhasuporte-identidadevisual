# Teslinha Suporte — Identidade visual

Materiais institucionais e peças de divulgação da Teslinha Suporte, empresa de tecnologia com atuação em desenvolvimento de sistemas, sites, aplicativos, automações e assistência técnica.

## Estrutura

```text
.
├── assets/
│   ├── logo/       # Logos em PNG e PDF vetorial
│   ├── referencias/ # Referências de layout e direção visual
│   └── marketing/  # Artes prontas para divulgação
├── .agents/
│   └── skills/teslinha-suporte/ # Convenções do projeto para o Codex
├── docs/
│   └── empresa.md  # Perfil institucional e escopo de serviços
├── .env            # Credenciais locais; não versionado
└── README.md
```

## Identidade visual

A identidade combina azul intenso, azul claro, branco e fundo escuro. A logo associa uma lâmpada, um notebook e um movimento ascendente, representando inovação, tecnologia e suporte.

Paleta de referência:

| Papel | Cor |
| --- | --- |
| Fundo escuro | `#050B1A` |
| Superfície | `#101B36` |
| Azul principal | `#075BFF` |
| Azul claro | `#55B8FF` |
| Texto claro | `#FFFFFF` |

## Referências visuais

As imagens em [`assets/referencias/`](assets/referencias/) orientam as próximas peças de divulgação. Elas estabelecem uma linguagem quadrada e limpa, com fundo claro, manchete grande sobre um problema concreto, texto de apoio curto, imagem principal realista, arco azul da marca e logo na base. São referências de composição e design; textos e imagens devem ser originais em cada nova criação.

## Arte disponível

- [Post minimalista — desenvolvimento de sistemas](assets/marketing/teslinha-desenvolvimento-sistemas-instagram-v2.png)
- [Primeira versão do post](assets/marketing/teslinha-desenvolvimento-sistemas-instagram.png)

## Email — automação para Instagram

O arquivo [`email-automacao-instagram.html`](email-automacao-instagram.html) usa a direção visual **Teslinha clara**: fundo azul muito claro, superfícies brancas, texto azul-marinho, azul elétrico como cor principal e amarelo no destaque comercial. O CTA do WhatsApp usa verde escuro funcional para identificação rápida e contraste.

O email não depende de JavaScript, fontes externas ou imagens remotas. A estrutura usa tabelas e estilos inline para compatibilidade com clientes de email, além de um botão VML alternativo para versões do Outlook que usam o mecanismo do Microsoft Word.

## Perfil da empresa

O escopo institucional completo está em [docs/empresa.md](docs/empresa.md). Ele descreve os serviços, públicos atendidos, área de atuação e limites das informações disponíveis.

## Comercial em motion — sistemas e automações

O projeto executável do comercial vertical de 60 segundos da Teslinha Suporte está em [`motion/`](motion/README.md), com React, TypeScript, Remotion, oito cenas independentes, logo oficial, fontes locais e efeitos sonoros originais. O roteiro foi aprovado em 23/10/2026.

O mesmo projeto contém a composição `TeslinhaSites`, um comercial separado de 41 segundos sobre criação de sites, inspirado no prompt “motion 044” fornecido pelo usuário. O MP4 final é gerado em `out/video.mp4` com `cd motion && npm run sites:render`.

```bash
cd motion
npm ci
npm run studio
npm run render
npm run verify
```

O render gera a versão com narração contextual na voz A e música discreta em `out/teslinha-commercial-voz-a-musica-v02.mp4` em 1080×1920, 30 FPS, H.264. A pasta de saída e as dependências não são versionadas. A documentação do projeto explica configuração, áudio opcional, testes e análise da referência. Dados de interfaces são demonstrativos.

## Segurança de credenciais

Credenciais e tokens locais devem ficar no arquivo `.env`, que é ignorado pelo Git. Nunca publique esse arquivo, coloque segredos no README ou envie tokens em commits. Se uma credencial for exposta, revogue-a e gere outra no Meta antes de utilizá-la.

## Skill do projeto

As tarefas relacionadas a este repositório usam a skill local em `.agents/skills/teslinha-suporte/SKILL.md`. Ela centraliza as convenções da marca e, para novas imagens geradas, usa nomes com data, hora, descrição e versão:

```text
YYYY-MM-DD_HH-mm-ss_descricao-curta_vNN.ext
```

Exemplo: `2026-10-15_18-30-00_desenvolvimento-sistemas_v01.png`.

Publicações no feed devem acompanhar uma legenda persuasiva em português, com palavras-chave relevantes usadas naturalmente, benefício claro e chamada para ação. Publicações nos Stories podem usar apenas o texto da arte quando isso fizer sentido.

Para Stories, sempre criar uma versão vertical `9:16` — preferencialmente `1080x1920 px` — com textos e logo dentro da área central segura. Não reutilizar diretamente uma arte quadrada do feed, pois o Instagram pode cortá-la.

## Publicação no Instagram

A publicação via API do Instagram exige uma conta profissional, um token válido com as permissões necessárias e uma URL pública para a imagem. O arquivo local não é enviado diretamente pela API; a URL precisa ser acessível pelos servidores do Meta.

## Gerador de e-mails por nicho

O gerador lê uma planilha `.xlsx` ou `.csv` com contatos que autorizaram marketing e cria um HTML personalizado para cada linha autorizada.

```bash
python3 -m pip install -r requirements.txt
python3 -m src.gerar_emails entrada/contatos.xlsx --saida saida
```

As colunas obrigatórias são `nome_contato`, `empresa`, `nicho`, `email` e `autorizou_marketing`. Os perfis de imobiliária, barbearia e fallback ficam em [`config/nichos.json`](config/nichos.json). O modelo HTML fica em [`templates/email-prospeccao.html`](templates/email-prospeccao.html), e os arquivos gerados e o relatório ficam em `saida/`.

Linhas sem autorização positiva não geram e-mail. Para entender o formato da planilha e os campos opcionais, consulte [`entrada/README.md`](entrada/README.md).
