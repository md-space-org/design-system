# Histórico de mudanças

## 23/12/2026 · Distribuição experimental

Adotada a licença MIT, com o texto integral em `LICENSE` no repositório e no pacote npm.

Preparado o pacote público `@mdspace/ui` com tag `alpha`, testes de instalação isolada e validação em pushes para main e tags de versão. Nenhum envio automático.

## 23/12/2026 · Identidade MD Space

A biblioteca passou de Forma UI para MD UI. Substitua `forma-ui` por `@mdspace/ui` nos imports de componentes e estilos. Migre tokens de `--forma-*` para `--md-*` e o atributo de tema para `data-md-theme`.

## 0.1.0-alpha.0 · 22/12/2026 · Local

Primeira versão experimental. Candidato à publicação na tag alpha.

- Adicionados os 15 componentes P0 e as primitivas Container, Stack, Grid e Divider.
- Temas claro, escuro e do sistema com personalização de variáveis e escopo para portais.
- Distribuição ESM com módulos separados para tree shaking, declarações TypeScript e CSS compilado.
- Catálogo Storybook, prévia HTML offline com busca, formulários e interações.
- Testes de componente, hidratação, contraste, acessibilidade e consumo do arquivo empacotado.

O diálogo depende da API nativa do navegador. A revisão visual, a avaliação com leitores de tela e a compatibilidade entre navegadores continuam pendentes.
