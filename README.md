# MD UI

`md/ui` é a biblioteca de componentes React do MD Space, construída com Tailwind CSS e TypeScript. O pacote `@mdspace/ui` está em fase experimental.

## Explorar

Abra **preview.html** no navegador para buscar componentes, testar os formulários, navegar pelas abas e comparar temas. O arquivo gerado funciona offline. Para recriá-lo, execute `pnpm build:preview`.

O ambiente de desenvolvimento usa Node 24 e pnpm 11.28.13. Após `pnpm install --frozen-lockfile`, use `pnpm dev` para a prévia Vite ou `pnpm storybook` para o catálogo completo.

## Consumir o pacote experimental

Use React e React DOM 19. Instale a versão experimental com `npm install @mdspace/ui@alpha`. Para usar localmente, execute `pnpm run release:pack` no repositório e instale o arquivo `.tgz` gerado em `artifacts/` no consumidor. O CSS é compilado na biblioteca, sem preflight global.

```tsx
import { ThemeProvider, Card, Badge, Button, Input } from '@mdspace/ui'
import '@mdspace/ui/styles.css'

export function Perfil() {
  return (
    <ThemeProvider theme="system" tokens={{ '--md-radius-md': '1rem' }}>
      <Card>
        <Card.Header>
          <Badge>Rascunho</Badge>
          <Card.Title>Perfil</Card.Title>
        </Card.Header>
        <Card.Content>
          <form>
            <Input label="Nome" name="nome" required />
            <Button type="submit">Salvar</Button>
          </form>
        </Card.Content>
      </Card>
    </ThemeProvider>
  )
}
```

Use `light`, `dark` ou `system`. Para preservar personalizações em `ThemePortal`, passe as variáveis em `tokens`. Estilos herdados apenas do DOM local podem ficar fora do portal. A fonte Inter é opcional.

## Verificações

| Comando                                              | Escopo                                                                 |
| ---------------------------------------------------- | ---------------------------------------------------------------------- |
| `pnpm lint` e `pnpm format`                          | Análise estática e formatação                                          |
| `pnpm typecheck:core`                                | Biblioteca, testes e configurações Vite                                |
| `pnpm typecheck`                                     | Inclui o catálogo e o Storybook                                        |
| `pnpm test`                                          | Comportamento, semântica, temas e portais                              |
| `pnpm build && pnpm smoke`                           | ESM, tipos, CSS, renderização no servidor e tamanhos gzip dos arquivos |
| `pnpm build:preview && node tests/check-preview.mjs` | Prévia independente, navegação e troca de tema em jsdom                |
| `pnpm build:storybook`                               | Catálogo estático                                                      |
| `pnpm test:consumers`                                | Empacotamento, uso do tarball em dois cenários e orçamento de produção |
| `pnpm test:browser`                                  | Playwright e Axe na prévia gerada, com Chromium instalado              |

## Componentes experimentais

| Grupo               | Exportações                                           |
| ------------------- | ----------------------------------------------------- |
| Ações               | Button, IconButton                                    |
| Formulários         | Input, Textarea, Select, Checkbox, RadioGroup, Switch |
| Conteúdo e feedback | Card, Badge, Alert, Spinner, Skeleton                 |
| Interações          | Dialog, Tabs                                          |
| Layout              | Container, Stack, Grid, Divider                       |
| Temas               | ThemeProvider, ThemePortal, useTheme                  |

Use `Button` com `type="submit"` apenas para enviar formulários. `IconButton` exige `aria-label` e aceita um elemento em `icon`. O consumidor escolhe o conjunto de ícones. A versão atual não distribui Lucide.

Para campos nativos, forneça `name` e `label`. Use `description` para instruções permanentes e `error` para erros de validação. O consumidor controla a mensagem e a validação de negócio. Para campos controlados, combine `value` ou `checked` com `onChange`. RadioGroup e Tabs usam `onValueChange`.

Use `Dialog.Title` e ofereça uma ação de fechamento visível. O diálogo depende de suporte nativo a `showModal()`. Em Tabs, associe cada par de Trigger e Content pelo mesmo valor único. Defina uma aba inicial habilitada. Escolha `activationMode="manual"` se mudar de painel tiver custo alto.

## Licença

O MD UI é distribuído sob a [licença MIT](LICENSE). Os avisos das dependências distribuídas acompanham o pacote em `THIRD_PARTY_LICENSES.md`.
