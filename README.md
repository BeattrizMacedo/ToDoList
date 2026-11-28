# Minhas Tarefas — To-Do List

Aplicação web de gerenciamento de tarefas desenvolvida com React e integrada ao Back4App por meio de uma API REST.

O projeto foi desenvolvido como atividade acadêmica do curso de Sistemas para Internet da Universidade Católica de Pernambuco (UNICAP).

## Funcionalidades

- Cadastro de novas tarefas.
- Listagem de tarefas armazenadas no banco de dados.
- Marcação de tarefas como concluídas.
- Exclusão de tarefas.
- Persistência dos dados após o recarregamento da página.
- Interface responsiva.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- HTML5
- CSS3
- Back4App
- REST API
- Lucide React
- Git e GitHub
- Vercel

## Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/BeattrizMacedo/ToDoList.git
```

2. Acesse a pasta do projeto:

```bash
cd ToDoList
```

3. Instale as dependências:

```bash
npm install
```

4. Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

```env
VITE_APP_ID=
VITE_REST_KEY=
```

5. Preencha as variáveis com as credenciais do seu aplicativo Back4App.

6. Crie uma classe chamada `Tarefa` no Back4App, contendo os campos `titulo` (String) e `concluida` (Boolean), e configure as permissões necessárias.

7. Execute o projeto:

```bash
npm run dev
```

8. Acesse `http://localhost:5173/` no navegador.

## Integração com a API

A aplicação utiliza os métodos HTTP GET, POST, PUT e DELETE para consultar, cadastrar, atualizar e excluir tarefas no Back4App.

## Deploy

Acesse a aplicação: [To-Do List]([LINK_DA_VERCEL](https://to-do-list-omega-five-74.vercel.app/))
