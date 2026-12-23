# MD UI · Validação da versão 0.1.0-alpha.0

Verificações locais em 23/12/2026 com Node 24.9, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5, Vite 8.4.5 e Storybook 10.6.11. Estas versões registram o ambiente observado. Versões mínimas ainda dependem de testes.

## Evidências por critério

| Critério | Evidência e limites |
|---|---|
| AC-01 e AC-02 | Dois projetos locais instalam o mesmo tarball via npm offline com React e React DOM próprios. Verificamos a resolução das dependências locais, o build Vite e a renderização no servidor com tokens personalizados. A adoção em aplicações reais permanece pendente. |
| AC-03 | Testes de escopo, troca de tema e portal. Conferir visualmente o diálogo nativo e o tema do sistema. |
| AC-04 | Testes de validação, mensagens, submissão e serialização de formulários nativos. |
| AC-05 | Testes de teclado e seleção em Tabs. Dialog usa um substituto de showModal em jsdom. Pendente confirmar foco inicial, contenção, Escape e retorno de foco em navegador. |
| AC-06 | Build do Storybook com 67 histórias e 19 páginas de documentação. A prévia offline contém 59 exemplos individuais, três composições, introdução e fundamentos. |
| AC-07 | Importação sem DOM no Node e hidratação das três composições em jsdom. Falta validar em um framework SSR. |
| AC-08 | ESLint, TypeScript, Vitest, build e Axe em DOM simulado verificados localmente. CI remoto ainda sem execução confirmada. |
| AC-09 | Foram preparados testes a 320 e 1280 px. Chrome encerrou durante a inicialização local. Conferir zoom, reflow, textos longos, toque e rolagem antes da aprovação. |
| AC-10 | Tarball local com ESM, CSS compilado, tipos, README, changelog e avisos de licença. Sem publicação. |
| AC-11 | Consumidor Vite em produção, com React externo, importando Button, Input, Card e Badge. JS de 930 bytes gzip para limite de 15.000, CSS de 3.545 bytes gzip para limite de 35.000. Os testes verificam a remoção de módulos não usados. |
| AC-12 | As únicas dependências pares em execução são React e React DOM. |
| AC-13 | Sem Lucide distribuído. Rever licenças a cada empacotamento. O pacote inclui o aviso do Tailwind CSS. |

## Limites e próximas verificações

- A suíte local cobre 33 testes. O teste de tokens verifica 28 pares em cada tema e referências a variáveis CSS. O Axe da prévia avalia a estrutura do DOM, sem medição de contraste renderizado ou reconhecimento de fontes de ícones.
- O lockfile está presente. Uma instalação congelada em ambiente limpo permanece pendente porque o cache offline não contém todos os metadados de dependências.
- Executar a suíte de navegador com a prévia atualizada. Revisar as imagens nas duas larguras e nos dois temas. Estabelecer referências visuais apenas após aprovação humana.
- Verificar navegação, anúncios, foco e erros com VoiceOver ou NVDA, ampliação de 200% e redução de movimento. Confirmar suporte nos navegadores alvo e medir cobertura antes de classificar componentes como estáveis.
- Confirmar a permissão de publicação em @mdspace, a aprovação da versão e a política de distribuição. O candidato usa a licença MIT e acesso público no npm.
