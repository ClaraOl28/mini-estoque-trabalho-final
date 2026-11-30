 Mini Estoque

Aplicativo mobile de gestão de estoque (Mini ERP local), feito como trabalho final da disciplina de Programação para Ambientes Móveis.

 Funcionalidades

- Login: e-mail e senha com validação de campos obrigatórios, indicador de carregamento e autenticação simulada.
  
- Cadastro: formulário para adicionar produtos (nome, preço e quantidade inicial).
  
- Estoque: lista de produtos com quantidade atual e alerta visual de estoque baixo.
  
- Saída: busca de produtos, lista suspensa para escolher o item, campo numérico de quantidade e registro da baixa com abatimento do saldo.

Tecnologias

- React Native com Expo
- TypeScript
- React Navigation (Stack e Bottom Tabs)
- Context API (estado global em memória)
- @expo/vector-icons

Estrutura do projeto

- 'src/components': componentes reutilizáveis
- 'src/context': ProductContext (estado global dos produtos)
- `src/global`: tema (cores)
- `src/pages`: Login, Register, StockList e StockOut
- `src/routes`: Stack (Login para as abas) e Bottom Tabs

Cada página e componente tem seu próprio arquivo `styles.ts`, separado do `.tsx`.

 Como executar

1. Instale as dependências com o comando `npm install`
2. Inicie o projeto com o comando `npx expo start`
3. Escaneie o QR code com o app Expo Go, ou use `npx expo start --web` para abrir no navegador

 Login de teste

- E-mail: admin@estoque.com
- Senha: 123456

## Autoria

Desenvolvido por: Ana Clara Oliveira 
