# MD UI — Especificação do Design System

**Versão 0.1 · Aprovada para implementação inicial em 22/12/2026**

Documento funcional, visual e técnico para desenvolvedores front-end e mantenedores de aplicações web. **A aprovação permite desenvolver e testar localmente. A publicação exige autorização separada.**

React, Tailwind CSS e identidade visual própria estão confirmados. MD UI é o design system do MD Space. A assinatura é `md/ui` e o pacote público é `@mdspace/ui`. TypeScript integra a plataforma proposta. Valores, ferramentas complementares, prioridades e metas técnicas aguardam validação. Consulte [VALIDACAO.md](VALIDACAO.md) para distinguir requisitos e resultados verificados.

## 1. Visão e objetivos

Distribuir um pacote versionado que seja a referência de design e comportamento em múltiplas aplicações. Centralizar componentes acessíveis, responsivos, tipados e testáveis reduz duplicação e permite personalizar temas sem perder padrões de interação. Documentar decisões e contratos públicos para facilitar a evolução.

Ficam fora do escopo aplicações completas, regras de negócio, estado global, serviços HTTP e substituição de roteadores, formulários ou camadas de dados. Evitar copiar identidades existentes, exigir cópia de arquivos internos, antecipar todo o catálogo ou expor configurações que comprometam a consistência.

### Indicadores de sucesso

- Dois projetos independentes instalam o mesmo pacote. Um deles troca cores e raios sem editar componentes.
- Atualizações compatíveis preservam o código consumidor.
- Cada componente estável possui documentação, histórias dos estados relevantes, testes de comportamento e checklist de acessibilidade.
- O número de componentes duplicados nas aplicações diminui com as migrações.

## 2. Princípios de design

Manter uma linguagem visual reconhecível e interações previsíveis. Partir de HTML semântico e operação por teclado. Compor peças pequenas, independentes do domínio, com variantes semânticas e pontos explícitos de extensão. Projetar primeiro para telas pequenas, preservando ações essenciais. Sincronizar o catálogo com cada versão distribuída.

## 3. Direção visual

### 3.1. Identidade

Combinar verde-petróleo nas ações principais com branco e neutros naturais nas superfícies. Reservar o verde-lima suave para ênfase e seleção, evitando texto lima sobre fundo claro. Usar hierarquia tipográfica clara, bordas suaves, sombras discretas e ícones de contorno alinhados e de espessura uniforme. Evitar gradientes e efeitos sem função. A identidade deve servir a dashboards, ferramentas de produtividade, SaaS e sistemas administrativos.

### 3.2. Tokens semânticos

Validar cada par de conteúdo e fundo em componentes e estados reais nos dois temas antes de aprovar a paleta.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| background | #F6F7F2 | #111C18 | Fundo da aplicação |
| surface | #FFFFFF | #192821 | Cards, modais e campos |
| surface-muted | #EDF0E9 | #23352C | Fundos secundários |
| foreground | #192B27 | #EDF5EC | Texto principal |
| foreground-muted | #4E625B | #B0C4B6 | Texto auxiliar |
| border | #C6D3C9 | #4C6557 | Separadores decorativos |
| border-control | #64766D | #94A99A | Limites essenciais de controles |
| primary | #165743 | #C8EC8D | Ação principal |
| primary-hover | #0D4332 | #DAF8AD | Ação sob o ponteiro |
| on-primary | #FFFFFF | #132C1C | Conteúdo sobre primary |
| accent | #D4EF95 | #C8EC8D | Ênfase pontual |
| on-accent | #132C1C | #132C1C | Conteúdo sobre accent |
| success | #146642 | #84E0A6 | Sucesso |
| warning | #84530D | #FFD787 | Atenção |
| danger | #A62C2E | #FF9B9B | Erro ou ação destrutiva |
| info | #1F5B8C | #99CEFF | Informação |
| focus | #14704F | #C8EC8D | Foco |

Definir conforme necessário `pressed`, `selected`, `disabled`, `status-background`, `status-foreground`, `on-danger` e `overlay`. Nunca usar apenas `border` para identificar um controle essencial.

### 3.3. Arquitetura de tokens

| Camada | Função | Exemplos |
|---|---|---|
| Primitivos | Escalas reutilizáveis | green.700, neutral.100, spacing.4 |
| Semânticos | Responsabilidades visuais | color.primary, color.surface, color.focus |
| Componente | Ajustes locais indispensáveis | button.height.md, dialog.max-width |

Expor CSS Custom Properties com prefixo `--md-` e mapear Tailwind a partir da mesma fonte. Componentes consomem tokens semânticos e, excepcionalmente, específicos. Evitar valores arbitrários de cor, raio, dimensão e sombra. Temas substituem valores semânticos sem mudar a estrutura. Avaliar impacto de compatibilidade ao remover ou renomear tokens públicos.

### 3.4. Escalas

| Sistema | Referências propostas |
|---|---|
| Espaçamento | 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 px |
| Raio | 4, 8, 12, 16, 24 px e circular |
| Texto | 12, 14, 16, 18, 20, 24, 32, 40 px |
| Peso | 400, 500, 600, 700 |
| Altura de controles | sm 36, md 44, lg 52 px |
| Ícones | 16, 20, 24 px |
| Transição | 100, 150, 200 ms |
| Elevação | Sem sombra, baixa, média, alta |
| Breakpoints | 640, 768, 1024, 1280, 1536 px |
| Camadas | base, dropdown, sticky, overlay, dialog, toast, tooltip |

Documentar a escala de camadas. Preferir unidades relativas para texto, espaçamento e dimensões dependentes do conteúdo. Inter é opcional, com alternativas system-ui e sans-serif. O consumidor controla o carregamento. Considerar Lucide e garantir nome acessível para ações com ícones.

### 3.5. Temas e responsividade

Permitir tema claro, escuro ou do sistema por atributo ou provider, inclusive em regiões isoladas. Portais preservam tema e tokens locais. Permitir troca em execução e evitar flashes na hidratação com SSR. Restringir estilos aos componentes.

Quebrar textos longos, prever rolagem para tabelas e conteúdo largo, manter ações de modais acessíveis no viewport e reposicionar menus para evitar cortes.

## 4. Arquitetura técnica

### 4.1. Plataforma e ferramentas

React cuida da composição e Tailwind CSS dos estilos. Para as demais responsabilidades, avaliar as opções abaixo.

| Responsabilidade | Recomendação |
|---|---|
| Contratos, build e declarações | TypeScript e Vite |
| Personalização em execução | CSS Custom Properties |
| Interações acessíveis sem estilo imposto | Radix UI Primitives |
| Catálogo e desenvolvimento isolado | Storybook |
| Testes de comportamento | Vitest, Testing Library e user-event |
| Acessibilidade e navegador | Axe e Playwright |
| Padronização | ESLint e Prettier |
| Versões e entrega | Changesets, CI e registry npm |

Selecionar versões estáveis após provas de integração, registrar matriz de compatibilidade e fixar dependências em lockfile.

### 4.2. Organização proposta

Manter um repositório simples no MVP. Considerar monorepo apenas se surgirem pacotes independentes.

| Caminho | Conteúdo |
|---|---|
| `src/components/<Nome>/` | Implementação, tipos, estilos locais, testes e histórias |
| `src/tokens/`, `src/themes/`, `src/styles/` | Escalas, escopo de tema, CSS e integração Tailwind |
| `src/primitives/` | Adaptadores de comportamento necessários |
| `src/hooks/`, `src/utils/` | Hooks recorrentes e funções internas puras |
| `src/index` | Exportações públicas explícitas |
| `.storybook/` | Configuração do catálogo |
| `tests/` | Integração, temas e consumo do pacote |

### 4.3. Distribuição e consumo

- Entregar pacote npm independente com ESM, declarações TypeScript e entrada de CSS compilado. Adicionar CJS apenas por necessidade comprovada. Documentar imports públicos de componentes, tipos e estilos.
- Declarar React e React DOM como peer dependencies. Permitir tree shaking e justificar dependências grandes.
- Prefixar estilos, excluir preflight global e preservar elementos externos, inclusive body, títulos, campos e botões. O consumidor dispensa recompilação dos arquivos internos pelo Tailwind.
- Evitar acesso a window, document e localStorage na importação. Validar o tarball em projetos limpos React/Vite e React com SSR, por exemplo Next.js. Verificar hidratação e limites de Client Components antes da liberação.

### 4.4. Contrato comum

Usar PascalCase para componentes e camelCase para props. Priorizar HTML nativo. Preservar atributos e eventos aplicáveis, refs interativas, `className`, `style`, `aria-*` e `data-*`. Filtrar props internas antes do DOM. Expor tipos úteis e oferecer slots ou partes compostas para extensões estruturais.

Quando aplicável, aceitar `value/defaultValue`, `checked/defaultChecked` e `open/defaultOpen` com callbacks correspondentes. Usar variantes semânticas e tamanhos sm, md e lg, com md padrão. Desabilitar impede ações. Carregamento mantém o nome acessível e bloqueia repetições. Permitir traduzir rótulos internos e evitar textos de negócio fixos.

## 5. Inventário e especificação funcional

### 5.1. P0 — MVP obrigatório na proposta

A fundação inclui ThemeProvider ou equivalente, tokens, tipografia, ícones, Divider, Container, Stack e Grid. As primitivas de layout complementam o Tailwind da aplicação.

| Componente | API e comportamento esperado |
|---|---|
| Button | primary, secondary, outline, ghost, destructive. sm/md/lg, loading, disabled, ícones inicial e final, fullWidth. Ativação por clique e teclado. Submissão apenas com submit explícito. Loading bloqueia duplicação e preserva o nome. |
| IconButton | Variantes e tamanhos de Button, ícone e nome acessível obrigatório mesmo com tooltip. |
| Input | Tipos HTML usuais, label, description, error, required, disabled, readOnly, prefix/suffix. Associar rótulo e mensagens. Integrar formulários nativos e externos. |
| Textarea | Regras de rótulo, descrição, erro, obrigatoriedade e desativação de Input. Aceitar rows e redimensionar verticalmente por padrão. |
| Select | Nativo, opções, label, placeholder, value, disabled, error e required. Suportar teclado e submissão. Manter label mesmo com placeholder. |
| Checkbox | checked, defaultChecked, indeterminate, label, description e disabled. Alternar por Espaço ou clique no rótulo. Expor estado misto. |
| RadioGroup | Opções, valor, rótulo de grupo, disabled e error. Agrupamento semântico, seleção única, rótulos vinculados e navegação por teclado. |
| Switch | checked, defaultChecked, label, description e disabled. Comunicar nome e estado de uma configuração binária. Evitar para seleção múltipla. |
| Card | Header, Title, Description, Content e Footer. Espaçamento consistente e semântica explícita para eventuais ações. |
| Badge | neutral, success, warning, danger e info. Estado passivo identificável pelo texto. |
| Alert | Tons de Badge, título, descrição e ação opcional. Reservar anúncios interruptivos para urgências. |
| Spinner | Tamanho e rótulo contextual. Evitar anúncio duplicado em regiões já nomeadas. |
| Skeleton | Texto, retângulo ou círculo com dimensões. Reservar espaço e manter o esqueleto decorativo em região marcada como ocupada. |
| Dialog | Trigger, Content, Title, Description, Footer, Close e open/defaultOpen. Definir foco inicial, conter e devolver foco, tornar fundo inerte, fechar com Escape por padrão e preservar ações em telas pequenas. |
| Tabs | List, Trigger, Content, value/defaultValue e orientação. Associar abas e painéis, navegar por setas e mostrar foco. Documentar ativação manual ou automática. |

### 5.2. P1 — Após validação do MVP

| Grupo | Componentes | Avaliar |
|---|---|---|
| Navegação | Breadcrumb, Pagination, DropdownMenu | Página atual, previsibilidade e teclado |
| Overlays | Tooltip, Popover, Drawer | Colisões, foco e fechamento |
| Feedback | Toast, Progress, EmptyState | Anúncios, temporização configurável e ações |
| Dados | Avatar, Table | Cabeçalhos semânticos, responsividade e estados |
| Formulários | Combobox, MultiSelect, Slider | Acessibilidade e contratos de valores |

### 5.3. P2 — Sob demanda

DatePicker, DataTable avançada, Command Palette, Sidebar composável, upload e gráficos aguardam validação de qualidade e adoção do MVP. Justificar demanda, dependências, complexidade de acessibilidade e manutenção antes de priorizar.

### 5.4. Estados visuais

Documentar estados aplicáveis e combinações relevantes por componente.

| Estado | Critério |
|---|---|
| Default | Tokens e contraste aprovados |
| Hover | Feedback sutil, dispensável em toque |
| Focus visible | Indicador perceptível, sem cortes, com forma além da cor |
| Active / pressed | Resposta imediata |
| Selected / checked | Indicação persistente e semântica |
| Disabled | Indisponibilidade perceptível e ação bloqueada |
| Loading | Espera comunicada e repetição bloqueada quando aplicável |
| Invalid | Texto e semântica de erro além da borda |

## 6. Qualidade e requisitos não funcionais

### 6.1. Acessibilidade

Meta proposta de WCAG 2.2 AA para componentes e exemplos. Verificar contraste de 4,5:1 para texto comum e 3:1 para texto grande e elementos não textuais essenciais, conforme aplicável. Preferir alvos principais de 44 × 44 px e validar também os menores.

Revisar semântica, nomes, erros, teclado, ordem e visibilidade do foco. Respeitar prefers-reduced-motion e manter leitura e interação durante animações. Testar zoom de 200%, ampliação de texto e refluxo a 320 px CSS. Complementar automação com revisão manual e NVDA ou VoiceOver em componentes complexos. Registrar limitações e plano de correção antes de considerar estabilidade.

### 6.2. Desempenho e compatibilidade

Medir o que o consumidor carrega em produção. Calibrar os limites iniciais com a primeira medição de referência.

| Medida | Orçamento proposto com gzip |
|---|---|
| JS de Button, Input, Card e Badge juntos, excluindo React | 15 KB |
| CSS global da biblioteca | 35 KB |

Evitar renderizações e dependências redundantes, recursos externos automáticos e APIs recentes sem suporte avaliado. Testar Chrome, Edge, Firefox e Safari em desktop e dispositivos móveis antes de fixar versões mínimas. Aceitar traduções extensas e formatos locais de números, datas e validações.

### 6.3. Testabilidade

Testar comportamento observável por clique, teclado, foco, preenchimento e seleção. Integrar formulários, portais com tema, SSR e pacote. Automatizar acessibilidade no catálogo e comparar imagens de referência em ambos os temas, desktop e mobile. Buscar 80% de cobertura de linhas nos módulos de comportamento. Cobrir fluxos críticos independentemente do percentual.

## 7. Documentação e desenvolvimento

O catálogo proposto em Storybook deve funcionar localmente sem serviços externos, com categorias, busca, controles de props e alternância de tema.

Cada componente estável documenta finalidade e contraindicações, anatomia, props, eventos, slots, variantes, dimensões, estados, exemplos e composições. Incluir formulários e teclado quando aplicáveis, acessibilidade, personalização isolada, ambos os temas e telas pequenas. Informar dependências, limitações e maturidade (experimental, beta, estável ou descontinuado).

A documentação global cobre introdução, instalação, imports de componentes e CSS, temas, tokens, convenções, contribuição, changelog, migração e integrações.

## 8. Governança, versionamento e publicação

1. Apresentar problema real, casos de uso e alternativas por composição. Validar identidade, interação, acessibilidade e API antes de implementar.
2. Abrir pull request com descrição e evidências. Registrar mudanças relevantes via Changesets ou equivalente.
3. Executar no CI de cada PR instalação reprodutível, lint, typecheck, testes, builds do pacote e catálogo e verificações de acessibilidade.
4. Documentar quebras durante 0.x e aplicar SemVer após estabilização. Fornecer migração para incompatibilidades e descontinuar antes de remover quando possível.
5. Confirmar licença, nome, escopo, visibilidade, registry e responsável. Publicar apenas com autorização explícita a partir de release ou tag aprovada. Impedir publicação pública acidental.

O MD UI é distribuído sob a [licença MIT](LICENSE). O pacote npm deve incluir o texto integral da licença.

### 8.1. Licenças de terceiros

Se adotarmos o Lucide, a [licença oficial](https://lucide.dev/license) permite uso comercial, modificação e redistribuição sem royalties. Ao redistribuir ícones, preservar os avisos de copyright e permissão da licença ISC e da MIT para os ícones herdados do Feather.

Antes de cada publicação, conferir as licenças da versão utilizada e incluir os textos aplicáveis em `THIRD_PARTY_LICENSES.md` no pacote distribuído.

## 9. Plano de entrega

| Fase | Entrega | Condição de saída |
|---|---|---|
| 0 — Fundação | Arquitetura, workspace, build, tokens, temas, Storybook e CI | Pacote mínimo empacotável, exemplo com dois temas e CI aprovado |
| 1 — Básicos | Button, IconButton, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Card e Badge | Estados documentados e comportamentos verificados |
| 2 — Interação e feedback | Alert, Spinner, Skeleton, Dialog, Tabs e layouts básicos | Foco, teclado, portais, visual e acessibilidade aprovados |
| 3 — Piloto | Candidato 0.1.x, documentação e dois projetos | Instalação independente, personalização e consumo validados |
| 4 — Evolução | P1 conforme demanda | Cada incremento atende aos critérios por componente |

## 10. Critérios de aceite

### 10.1. Definição de pronto por componente

- [ ] API pública tipada e consistente.
- [ ] Identidade e tokens aprovados, sem valores arbitrários desnecessários.
- [ ] Variantes e estados implementados e documentados.
- [ ] Temas claro e escuro verificados, inclusive em overlays.
- [ ] Teclado, foco, mouse e toque validados conforme aplicável.
- [ ] Semântica, nomes e anúncios de estado revisados.
- [ ] Testes de comportamento e acessibilidade aprovados.
- [ ] Conteúdo longo e viewport pequeno verificados.
- [ ] História interativa e orientação de uso disponíveis.
- [ ] Exportações e tipos verificados, sem dependências de domínio.
- [ ] Revisões visual e técnica concluídas e changelog atualizado.

### 10.2. Aceite do MVP

| ID | Cenário verificável |
|---|---|
| AC-01 | Instalar em projeto React limpo e renderizar Button, Input e Card sem copiar fontes. |
| AC-02 | Usar o mesmo pacote em segundo projeto com tokens personalizados, preservando pacote e estilos externos. |
| AC-03 | Alternar temas e verificar todas as cores semânticas e a preservação do tema de origem em diálogos. |
| AC-04 | Validar e submeter formulário nativo com Input, Select, Checkbox e Button. Conferir associação dos erros aos campos. |
| AC-05 | Operar Dialog e Tabs só com teclado. Testar foco inicial, navegação, fechamento e retorno de foco conforme aplicável. |
| AC-06 | Conferir todos os P0, estados relevantes, documentação básica e dois temas no catálogo. |
| AC-07 | Importar e hidratar o exemplo SSR escolhido sem erros. |
| AC-08 | Aprovar lint, typecheck, testes, builds e acessibilidade automatizada no CI. Registrar limitações da revisão manual. |
| AC-09 | Usar controles em tela pequena e com ampliação sem perder conteúdo ou ações essenciais. |
| AC-10 | Conferir versão, changelog, tipos, CSS compilado, documentação e instruções de integração no candidato ou pacote publicado. |
| AC-11 | Registrar medições no consumidor de referência e comparar com o orçamento. |
| AC-12 | Confirmar que nenhum componente exige lógica de negócio, roteador ou store global. |
| AC-13 | Se houver ícones do Lucide redistribuídos, abrir o tarball candidato e verificar se `THIRD_PARTY_LICENSES.md` contém os avisos aplicáveis da seção 8.1. |

## 11. Decisões pendentes

| Decisão | Proposta para revisão |
|---|---|
| Identidade visual | Validar o monograma MD, o verde-petróleo e os tons naturais |
| Versões mínimas de React, Tailwind e navegadores | Definir após prova de integração |
| Registro e visibilidade | npm público para `@mdspace/ui`. O repositório GitHub permanece privado |
| Pilotos | Dashboard e aplicação com formulários, preferencialmente existentes |
| Fonte adicional de design | Figma opcional, com tokens versionados e Storybook como referências técnicas |
| Idiomas e RTL | Textos localizáveis no MVP. RTL completo conforme demanda e validação |
| Revisão visual e releases | Proprietário ou mantenedor designado |

## 12. Resultado esperado

Novos projetos reutilizam componentes e tokens de uma biblioteca versionada, com identidade própria e documentação sincronizada. As equipes podem concentrar o desenvolvimento nas necessidades específicas da aplicação.

Alterações relevantes de escopo, identidade ou contratos públicos exigem atualização desta especificação e dos critérios de aceite.
