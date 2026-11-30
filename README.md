Mini Estoque

Aplicativo mobile de gestão de estoque (Mini ERP local), feito como trabalho final da disciplina de Programação para Ambientes Móveis.

 Funcionalidades

- Login: e-mail e senha com validação de campos obrigatórios, indicador de carregamento e autenticação simulada.
- Cadastro:formulário para adicionar produtos (nome, preço e quantidade inicial).
- Estoque: lista de produtos com quantidade atual e alerta visual de estoque baixo.
- Saída:busca de produtos, lista suspensa para escolher o item, campo numérico de quantidade e registro da baixa com abatimento do saldo.

Tecnologias

- React Native com Expo
- TypeScript
- React Navigation (Stack e Bottom Tabs)
- Context API (estado global em memória)
- @expo/vector-icons

Estrutura do projeto


src/
  components/   componentes reutilizáveis
  context/      ProductContext (estado global dos produtos)
  global/       tema (cores)
  pages/        Login, Register, StockList, StockOut
  routes/       Stack (Login → abas) e Bottom Tabs


Cada página e componente tem seu próprio arquivo styles.ts, separado do .tsx.

 Como executar

bash
npm install
npx expo start


Escaneie o QR code com o app Expo Go, ou use npx expo start --web para abrir no navegador.

Login de teste

- E-mail:admin@estoque.com
- Senha:******

Telas

| Login | Cadastro |
|-------|----------|
| [Login](prints/login.png) | [Cadastro](prints/cadastro.png) |

| Estoque | Saída |
|---------|-------|
| [Estoque](prints/estoque.png) | [Saída](prints/saida.png) |

 Autoria

Desenvolvido por: Ana Clara 
