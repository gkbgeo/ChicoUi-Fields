# ChicoUi-Fields

Componentes compound de formulários e campos para React e TypeScript, usando Zustand para estado compartilhado.

## Instalação pelo GitHub

Depois de criar e publicar o repositório, instale pelo endereço Git:

```bash
npm install git+https://github.com/SEU_USUARIO/ChicoUi-Fields.git
```

O nome `SEU_USUARIO` deve ser substituído pelo proprietário real do repositório. A instalação pelo Git executa `prepare`, que compila a biblioteca.

## Dependências do consumidor

React, Zustand, Bootstrap 5, React-Bootstrap, styled-components, Font Awesome e Material UI são dependências peer da biblioteca. O npm instala as versões compatíveis automaticamente em versões atuais; confira os avisos de peer dependencies caso seu projeto use versões diferentes.

Importe os estilos:

```ts
import "bootstrap/dist/css/bootstrap.min.css";
```

## Exemplo

```tsx
import { field, form, input } from "chico-ui-fields";

export function ProfileForm() {
  return (
    <form.Core id="profile-form">
      <field.Storage>
        <label htmlFor="name">Nome</label>
        <input.Core id="name" name="name" required />
      </field.Storage>
    </form.Core>
  );
}
```

Os exports também incluem `select`, `checker`, `file`, `search`, `textarea`, `clonableFields`, `FaIcon`, `useFormFieldStore` e utilitários de opções.

## Desenvolvimento

```bash
npm install
npm run dev:api
```

Em outro terminal:

```bash
npm run dev
```

A API simulada usa [db.json](./db.json) e disponibiliza as opções em `http://localhost:3001/options`. A demonstração busca esses dados ao abrir e oferece uma mensagem de erro com opção para tentar novamente se o servidor não estiver disponível. A demonstração de Input inclui um visualizador Sandpack somente leitura com o código-fonte exibido junto ao componente renderizado.

Para executar os testes da biblioteca:

```bash
npm test
```

## Publicação

Este pacote está preparado para instalação direta pela URL do GitHub. Para torná-lo público, crie um repositório público chamado `ChicoUi-Fields`, envie os arquivos e publique uma release/tag. A criação do repositório remoto requer autenticação na sua conta GitHub.

Licença: MIT.
