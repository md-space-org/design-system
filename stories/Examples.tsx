import { useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Container,
  Dialog,
  Divider,
  Grid,
  IconButton,
  Input,
  RadioGroup,
  Select,
  Skeleton,
  Spinner,
  Stack,
  Switch,
  Tabs,
  Textarea,
} from '../src'

const teams = [
  { value: 'design', label: 'Design' },
  { value: 'engineering', label: 'Engenharia' },
  { value: 'research', label: 'Pesquisa' },
]

export function Formulario() {
  const [sent, setSent] = useState('')
  return (
    <section className="book">
      <h1>Formulários</h1>
      <p>
        Experimente a validação nativa e a seleção pelo teclado. Os dados ficam
        nesta página.
      </p>
      <form
        className="demo-form"
        onChange={() => setSent('')}
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setSent(String(data.get('email')))
        }}
      >
        <Card>
          <Card.Header>
            <Card.Title>Convite para a equipe</Card.Title>
            <Card.Description>
              Informe os dados de quem vai participar.
            </Card.Description>
          </Card.Header>
          <Input
            label="E-mail"
            name="email"
            type="email"
            required
            placeholder="nome@exemplo.com"
          />
          <Select
            name="team"
            label="Equipe"
            required
            options={teams}
            placeholder="Escolha uma equipe"
          />
          <Textarea
            name="note"
            label="Mensagem"
            rows={3}
            description="Inclua uma breve apresentação."
          />
        </Card>
        <Card>
          <Card.Title>Permissões</Card.Title>
          <RadioGroup
            name="role"
            label="Nível de acesso"
            defaultValue="read"
            options={[
              { value: 'read', label: 'Leitura' },
              { value: 'write', label: 'Edição' },
            ]}
          />
          <Divider />
          <Switch label="Enviar lembrete" name="reminder" defaultChecked />
          <Checkbox label="Conferi as permissões" name="approved" required />
          <Button type="submit">Simular convite</Button>
          {sent && (
            <div role="status">
              Convite preparado para {sent}. Nenhum e-mail foi enviado.
            </div>
          )}
        </Card>
      </form>
    </section>
  )
}

export function Interacao() {
  const [choice, setChoice] = useState('')
  const [archived, setArchived] = useState(false)
  const [favorite, setFavorite] = useState(false)
  return (
    <section className="book">
      <h1>Interações</h1>
      <p>
        Use as setas nas abas. Abra o diálogo e pressione Escape para voltar ao
        botão de origem.
      </p>
      <Card>
        <Tabs defaultValue="project">
          <Tabs.List aria-label="Detalhes do projeto">
            <Tabs.Trigger value="project">Projeto</Tabs.Trigger>
            <Tabs.Trigger value="history">Histórico</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="project">
            <div className="demo-row">
              <Card.Title>Jardim editorial</Card.Title>
              <Badge tone={archived ? 'neutral' : 'success'}>
                {archived ? 'Arquivado' : 'Ativo'}
              </Badge>
              <IconButton
                variant="ghost"
                aria-label="Favorito"
                aria-pressed={favorite}
                onClick={() => setFavorite(!favorite)}
                icon={
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    fill={favorite ? 'currentColor' : 'none'}
                  >
                    <path d="m12 2 3 6.5 7 .9-5.1 5 1.2 7L12 18l-6.1 3.4 1.2-7-5.1-5 7-.9Z" />
                  </svg>
                }
              />
            </div>

            <Dialog>
              <Dialog.Trigger>
                {archived ? 'Restaurar projeto' : 'Arquivar projeto'}
              </Dialog.Trigger>
              <Dialog.Content>
                <Dialog.Title>
                  {archived ? 'Restaurar projeto?' : 'Arquivar projeto?'}
                </Dialog.Title>
                <Dialog.Description>
                  {archived
                    ? 'O Jardim editorial voltará à lista de projetos ativos.'
                    : 'Você poderá restaurar o Jardim editorial a qualquer momento.'}
                </Dialog.Description>
                <Dialog.Footer>
                  <Dialog.Close>Cancelar</Dialog.Close>
                  <Dialog.Close onClick={() => setArchived(!archived)}>
                    Confirmar
                  </Dialog.Close>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog>
          </Tabs.Content>
          <Tabs.Content value="history">
            <p>
              {archived
                ? 'Projeto arquivado.'
                : 'Projeto disponível para edição.'}
            </p>
          </Tabs.Content>
        </Tabs>
      </Card>
      <h2>Variantes de Button</h2>
      <div className="demo-row">
        {(
          ['primary', 'secondary', 'outline', 'ghost', 'destructive'] as const
        ).map((variant, i) => (
          <Button
            key={variant}
            variant={variant}
            onClick={() => setChoice(variant)}
          >
            {
              ['Principal', 'Secundário', 'Contorno', 'Discreto', 'Destrutivo'][
                i
              ]
            }
          </Button>
        ))}
        <Button loading>Salvando</Button>
        <Button disabled>Indisponível</Button>
      </div>
      <p role="status">{choice && 'Variante acionada: ' + choice}</p>
    </section>
  )
}

export function Retorno() {
  const [busy, setBusy] = useState(true)
  return (
    <section className="book">
      <h1>Feedback e layout</h1>
      <p>
        Container, Grid e Stack organizam mensagens e estados de carregamento.
      </p>
      <Container>
        <Stack>
          <Grid>
            <Alert
              title="Alterações salvas"
              description="A nova versão já está disponível."
              tone="success"
            />
            <Alert
              title="Revisão pendente"
              description="Confira as permissões antes de compartilhar."
              tone="warning"
            />
            <Alert
              title="Sem conexão"
              description="O rascunho foi mantido neste dispositivo."
              tone="danger"
            />
            <Alert
              title="Modo de leitura"
              description="Solicite acesso para editar."
              tone="info"
            />
          </Grid>
          <Divider />
          <div className="demo-row">
            <Button variant="outline" onClick={() => setBusy(!busy)}>
              {busy ? 'Mostrar conteúdo' : 'Simular espera'}
            </Button>
            {busy && <Spinner label="Carregando projeto" />}
          </div>
          <Card aria-busy={busy}>
            {busy ? (
              <>
                <Skeleton shape="text" />
                <Skeleton shape="rectangle" />
              </>
            ) : (
              <>
                <Card.Title>Jardim editorial</Card.Title>
                <Card.Description>
                  As alterações estão sincronizadas.
                </Card.Description>
              </>
            )}
          </Card>
        </Stack>
      </Container>
    </section>
  )
}
