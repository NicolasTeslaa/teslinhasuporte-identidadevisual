# Locução — comercial de sites

Roteiro original aprovado pelo usuário em 10/12/2026 para o vídeo de 41 segundos da Teslinha Suporte. A voz A é a mesma voz sintética `pm_alex` (Kokoro v1.0, pt-BR) já usada no comercial anterior da marca. O áudio do vídeo Miny de referência foi analisado para ritmo, mas não foi reutilizado nem clonado.

| Janela no vídeo | Texto |
| --- | --- |
| 0,27–2,67 s | Seu negócio precisa aparecer. |
| 3,03–7,47 s | Um link sozinho não conta toda a sua história. |
| 7,83–12,73 s | Seu site mostra quem você é, apresenta seus serviços e facilita o contato. |
| 13,00–16,50 s | Com a Teslinha Suporte, essa presença ganha forma. |
| 16,87–22,17 s | Páginas claras, com design profissional e conteúdo organizado. |
| 22,53–27,13 s | Tudo em um só lugar, no celular e no computador. |
| 27,57–34,67 s | A gente entende seu negócio e cria um site pensado para apresentar sua empresa do seu jeito. |
| 35,17–40,33 s | Peça seu site à Teslinha Suporte. Chame no WhatsApp. |

O número é mostrado na cena final, mas não é falado. Os oito trechos sintetizados couberam nas janelas com velocidade nativa 1,0, sem cortes ou aceleração. A montagem entrega WAV PCM mono a 48 kHz e 41 segundos; a música baixa gradualmente durante cada fala. O código e o modelo validam janelas e rejeitam qualquer clipe que exceda o espaço disponível.

Para regenerar a voz, instale `requirements-narration.txt` em `motion/.venv-narration` e coloque os arquivos oficiais do Kokoro em `motion/.models/kokoro`, conforme as instruções de `README.md`. Rode `npm run sites:narration -- --synthesize`, depois `npm run sites:render` e `npm run sites:verify`. O modelo e o ambiente não são versionados; o WAV final é.

## Verificação da versão exportada

Em 10/12/2026, `ffprobe` confirmou 1230 quadros, 1080×1920, 30 FPS, H.264, 41,003 s e áudio AAC estéreo. O FFmpeg decodificou o MP4 integralmente. A faixa final mediu −17,3 LUFS integrados e pico verdadeiro de −4,1 dBFS. A comparação de forma de onda do MP4 com o WAV gerado encontrou as oito falas, com correlação de 0,9939 a 0,9976. O verificador usa o roteiro versionado e o WAV; não depende de manifesto temporário. A transcrição automática reconheceu o conteúdo e “Teslinha Suporte”, mas contém variações de palavras; ela não equivale a uma revisão auditiva humana.
