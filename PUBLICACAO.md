# Publicação do MD UI

A versão inicial é `@mdspace/ui@0.1.0-alpha.0`. O repositório [md-space-org/design-system](https://github.com/md-space-org/design-system) é privado. A distribuição configurada no npm é pública e usa a tag `alpha`. O domínio mdspace.com.br não concede acesso ao escopo npm. Confirme se sua conta pode publicar pacotes públicos em `@mdspace`.

## 1. Revisar e empacotar

Use Node 24 e pnpm 11.28.13 na raiz do projeto. Se recebeu o ZIP, extraia-o primeiro. Execute a instalação congelada em uma cópia limpa.

```sh
pnpm install --frozen-lockfile
pnpm run release:pack
```

O segundo comando executa lint, tipos, testes, builds, instalação nos consumidores e validação do conteúdo do pacote. O arquivo fica em `artifacts/`. Para os testes de navegador, use `pnpm exec playwright install chromium` e `pnpm test:browser` ou confira o resultado do CI no GitHub.

## 2. Enviar ao GitHub

O repositório já existe. Confira a branch e os remotos configurados.

```sh
git status -sb
git remote -v
```

Se ainda não houver um remoto chamado `origin`, adicione o endereço oficial.

```sh
git remote add origin https://github.com/md-space-org/design-system.git
```

Revise e registre as mudanças locais na branch `main`. Se já estiverem registradas, pule o commit.

```sh
git add LICENSE package.json README.md PUBLICACAO.md CHANGELOG.md VALIDACAO.md SPEC.md tests/pack.mjs
git diff --cached --check
git diff --cached
git commit -m "Prepare public npm alpha release"
git push -u origin main
```

## 3. Aprovar a versão

Confira a execução de MD UI em Actions no commit enviado. Revise os testes, as capturas de tela e as pendências em VALIDACAO.md. A automação valida e gera artefatos sem publicar. Após aprovação, marque o mesmo commit, com a árvore de trabalho limpa.

```sh
git status --short
git tag -a v0.1.0-alpha.0 -m "MD UI 0.1.0-alpha.0"
git push origin v0.1.0-alpha.0
```

## 4. Publicar o arquivo aprovado

Use o pacote gerado no commit aprovado ou extraia o artefato `md-ui-npm` da execução da tag para `artifacts/`. Confira a conta, o escopo, a versão e os arquivos. A configuração pública torna o conteúdo do tarball acessível a qualquer pessoa. Confira se o pacote inclui a licença MIT em `LICENSE` e os avisos em `THIRD_PARTY_LICENSES.md`. Se necessário, use `npm login --registry=https://registry.npmjs.org/`. Não grave credenciais no projeto.

```sh
npm whoami --registry=https://registry.npmjs.org/
npm publish ./artifacts/mdspace-ui-0.1.0-alpha.0.tgz --dry-run --access public --tag alpha --registry=https://registry.npmjs.org/
```

Somente após confirmar a simulação, execute o comando que envia o pacote e consulte o resultado.

```sh
npm publish ./artifacts/mdspace-ui-0.1.0-alpha.0.tgz --access public --tag alpha --registry=https://registry.npmjs.org/
npm view @mdspace/ui@alpha version --registry=https://registry.npmjs.org/
```

No consumidor, instale com `npm install @mdspace/ui@alpha`. Se houver erro de permissão, resolva o acesso ao escopo antes de tentar novamente. Para versões futuras, atualize package.json, CHANGELOG.md e a tag correspondente.
