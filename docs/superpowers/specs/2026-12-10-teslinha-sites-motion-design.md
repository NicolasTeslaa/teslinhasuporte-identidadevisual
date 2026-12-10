# Motion Teslinha Suporte — criação de sites

## Objetivo e decisões aprovadas

Criar um vídeo comercial vertical para o serviço de criação de sites da Teslinha Suporte. O prompt anexado pelo usuário, com a referência “motion 044”, orienta a estrutura de cenas, o ritmo, a tipografia expressiva, as entradas e a vitrine de sites. A identidade visual e os dados da Teslinha vêm deste repositório. O usuário aprovou telas demonstrativas originais e a chamada final “Peça seu site à Teslinha Suporte” com WhatsApp (11) 91024-6542.

## Formato e linguagem

- Composição nova no projeto `motion/`, sem alterar o comercial existente.
- 1080×1920, 30 FPS, cerca de 41 segundos, exportação em `out/video.mp4`.
- Fundo marinho `#050B1A`, superfície `#101B36`, azul principal `#075BFF`, azul claro `#55B8FF` e branco. Logo oficial em `motion/public/brand/`.
- Tipografia grande, texto de apoio curto, movimentos e transições inspirados na estrutura do prompt, com margem mínima de 80 px e área segura para Story.
- Música instrumental discreta, sem locução. Os textos terão tempo de leitura suficiente.

## Sequência de cenas

1. **0–13 s: problema.** Um perfil com apenas um link e informações espalhadas evolui para a ideia “Seu negócio merece um site”. Usar interfaces genéricas, sem afirmar resultados comerciais.
2. **13–14 s: revelação.** Entrada da marca e da proposta “Sites criados para apresentar seu negócio”.
3. **14–34 s: vitrine.** Interfaces originais de sites em tela cheia, animadas no Remotion: apresentação da empresa, serviços, contato e versão para celular. A vitrine terá indicação discreta “Exemplo demonstrativo”. Alternar os exemplos com o ritmo e os tipos de transição do prompt.
4. **34–41 s: fechamento.** Logo oficial, chamada “Peça seu site à Teslinha Suporte” e WhatsApp (11) 91024-6542.

## Limites de conteúdo

Não mostrar preço, prazo, garantia, métricas de conversão, clientes reais ou recursos contratados como se fossem universais. Não reutilizar marca, textos, números de contato, áudio ou gravações do cliente da referência. Os sites exibidos são conceitos demonstrativos, sem vínculo com clientes.

## Implementação e verificação

Criar storyboard e composição isolados, registrar comportamento e requisitos de marca em testes antes da implementação, verificar RED → GREEN → REFACTOR, executar testes e checagem de tipos. Renderizar quadros distribuídos pelas cenas, inspecionar legibilidade, cortes e contraste, e gerar o MP4 final. Conferir metadados e reprodução do arquivo. A inspeção deve cobrir abertura, vitrine, transições e CTA.
