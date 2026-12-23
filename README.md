# As Crônicas dos Gatos das Sombras: O Segredo do Último Shogun

RPG livro-jogo mobile (interactive fiction) de fantasia sombria no Japão feudal felino.
Jogue em: https://metalsite.github.io/cronicas-gatos-das-sombras/

## O jogo

- 10 capítulos + capítulo bônus, 134 cenas numeradas, 322 escolhas, testes de d20, combates estratégicos, 6 finais + bônus, Novo Jogo+ e galeria de finais/conquistas.
- 9 gatos jogáveis (Bobtail, Maine Coon, Siamês, Bengal, Ragdoll, Scottish Fold, Sphynx, Persa e Angorá), 6 atributos e habilidade especial.
- 5 clãs com brasão, território, filosofia, líder e segredo; reputação viva.
- 10 yokai do folclore japonês com papel narrativo (kitsune, tanuki, tengu, oni, yurei, bakeneko, nekomata, yuki-onna, jorogumo, ryujin).
- Inventário, 14 pistas, diário de investigação, relações, XP/evolução, missões secundárias, conquistas, mapa que desbloqueia e histórico de decisões.
- Ilustração original única em cada uma das 134 cenas, coerente com o texto.
- Trilha sonora original com temas por situação e efeitos sonoros (ver CREDITOS-AUDIO.md).
- Salvamento automático em `localStorage` + código de partida para outro aparelho.

## Estrutura

- `index.html` — o jogo completo em arquivo único (HTML/CSS/JS, ilustrações WebP embutidas, trilha sintetizada via WebAudio). Sem servidor, sem banco de dados, sem dependências pagas.
- `README.md` — este arquivo.
- `CREDITOS-AUDIO.md` — créditos e licenças de áudio e arte.
- `sw.js` — service worker do PWA (instalável/offline após a primeira visita).

## Publicação (GitHub Pages)

1. Repositório público com `index.html` na raiz da branch `main`.
2. Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)` → Save.
3. O jogo fica em `https://<conta>.github.io/<repositorio>/` com HTTPS.

## Atualização

Substitua o `index.html` da raiz pela nova versão exportada (commit na `main`).
O GitHub Pages republica automaticamente em poucos minutos; confira o endereço
público após a atualização. O progresso salvo no navegador do jogador
(`localStorage`) é preservado entre versões compatíveis.

## Manutenção

- Mantenha o arquivo único abaixo de ~5 MB para carregar bem no celular.
- Cada ilustração deve ser referenciada uma única vez no código para a
  exportação não embutir cópias repetidas.
- Toda cena nova precisa de ilustração correspondente e tema de áudio da
  situação; personagem citado no texto deve aparecer na imagem.
