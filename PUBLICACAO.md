# Publicação do MD UI

A versão inicial é `@mdspace/ui@0.1.0-alpha.0`. O repositório sugerido é `md-ui`, privado. A distribuição configurada no npm é restrita e usa a tag `alpha`. O domínio mdspace.com.br não concede acesso ao escopo npm. Confirme se sua conta pode publicar pacotes privados em `@mdspace`.

## 1. Revisar e empacotar

Use Node 24 e pnpm 11.28.13 na raiz do projeto. Se recebeu o ZIP, extraia-o primeiro. Execute a instalação congelada em uma cópia limpa.

```sh
pnpm install --frozen-lockfile
pnpm run release:pack
```

O segundo comando executa lint, tipos, testes, builds, instalação nos consumidores e validação do conteúdo do pacote. O arquivo fica em `artifacts/`. Para os testes de navegador, use `pnpm exec playwright install chromium` e `pnpm test:browser` ou confira o resultado do CI no GitHub.

## 2. Enviar ao GitHub

Para a primeira publicação de um projeto sem Git, use os comandos abaixo. Confira a conta ativa e os arquivos preparados antes de criar o commit. Se já houver repositório, preserve o histórico e o remoto existente.

```sh
gh auth status
git init -b main
git add .
git diff --cached --stat
git diff --cached --check
```

Confirme que não há credenciais, arquivos de ambiente ou diretórios gerados. Depois, para criar um repositório privado novo na conta ativa, execute

```sh
git commit -m "Prepare MD UI 0.1.0-alpha.0"
gh repo create md-ui --private --source=. --remote=origin --push
```

Se o repositório remoto vazio já existe, substitua o comando de criação por `git remote add origin URL_DO_REPOSITORIO` e `git push -u origin main`. Caso precise entrar na conta, use `gh auth login` antes do envio.

## 3. Aprovar a versão

Confira a execução de MD UI em Actions no commit enviado. Revise os testes, as capturas de tela e as pendências em VALIDACAO.md. A automação valida e gera artefatos sem publicar. Após aprovação, marque o mesmo commit, com a árvore de trabalho limpa.

```sh
git status --short
git tag -a v0.1.0-alpha.0 -m "MD UI 0.1.0-alpha.0"
git push origin v0.1.0-alpha.0
```

## 4. Publicar o arquivo aprovado

Use o pacote gerado no commit aprovado ou extraia o artefato `md-ui-npm` da execução da tag para `artifacts/`. Confira a conta, o escopo, a versão e os arquivos. Se necessário, use `npm login --registry=https://registry.npmjs.org/`. Não grave credenciais no projeto.

```sh
npm whoami --registry=https://registry.npmjs.org/
npm publish ./artifacts/mdspace-ui-0.1.0-alpha.0.tgz --dry-run --access restricted --tag alpha --registry=https://registry.npmjs.org/
```

Somente após confirmar a simulação, execute o comando que envia o pacote e consulte o resultado.

```sh
npm publish ./artifacts/mdspace-ui-0.1.0-alpha.0.tgz --access restricted --tag alpha --registry=https://registry.npmjs.org/
npm view @mdspace/ui@alpha version --registry=https://registry.npmjs.org/
```

No consumidor autenticado, instale com `npm install @mdspace/ui@alpha`. Se houver erro de permissão ou plano, resolva o acesso ao escopo antes de tentar novamente. Mantenha o acesso restrito. Para versões futuras, atualize package.json, CHANGELOG.md e a tag correspondente.
