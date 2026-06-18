# 🎸 Nirvanna TADS Store

Projeto desenvolvido para a disciplina **Desenvolvimento Front-End II** do curso de **Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)**.

A **Nirvanna TADS Store** é uma aplicação web desenvolvida em React que simula uma loja virtual moderna, consumindo dados da API pública DummyJSON. O projeto implementa conceitos fundamentais de desenvolvimento Front-End, incluindo componentização, gerenciamento de estado, consumo de APIs, roteamento SPA e autenticação.

---

## 🚀 Funcionalidades

### 📦 Catálogo de Produtos

* Listagem dinâmica de produtos utilizando a API DummyJSON.
* Exibição de imagem, nome, categoria e preço.
* Layout responsivo.
* Navegação para página de detalhes.

### 🔍 Busca e Filtros

* Busca de produtos por nome.
* Filtro por categoria.
* Atualização automática dos resultados.

### 📄 Detalhes do Produto

* Página individual para cada produto.
* Exibição de:

  * Imagem
  * Nome
  * Descrição
  * Categoria
  * Preço
  * Avaliação
  * Estoque

### 🔐 Autenticação

* Login simulado utilizando Context API.
* Persistência de sessão através do LocalStorage.
* Logout.
* Controle de acesso a páginas protegidas.

### 🛡️ Rotas Protegidas

* Área VIP disponível apenas para usuários autenticados.
* Redirecionamento automático para a tela de login quando necessário.

### 🌐 Navegação SPA

* Implementação utilizando React Router.
* Rotas configuradas:

  * `/`
  * `/produto/:id`
  * `/login`
  * `/area-vip`
  * `*` (Página 404)

---

## 🛠 Tecnologias Utilizadas

* React 18
* React Router DOM
* JavaScript (ES6+)
* CSS3
* Vite
* Context API
* LocalStorage
* DummyJSON API

---

## 📁 Estrutura do Projeto

```text
src/
│
├── components/
│   ├── auth/
│   │   └── RotaProtegida.jsx
│   │
│   ├── catalogo/
│   │   ├── BuscadorRock.jsx
│   │   ├── CardProduto.jsx
│   │   ├── CatalogoRock.jsx
│   │   └── FiltroCategoria.jsx
│   │
│   └── layout/
│       ├── HeaderRock.jsx
│       ├── FooterRock.jsx
│       └── Layout.jsx
│
├── contexts/
│   └── AuthContext.jsx
│
├── hooks/
│   └── useCatalogo.js
│
├── pages/
│   ├── Home.jsx
│   ├── Produto.jsx
│   ├── Login.jsx
│   ├── AreaVIP.jsx
│   └── NotFound.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 👤 Usuários para Teste

### Usuário 1

```text
Email: nirvanna@rock.com
Senha: 123456
```

### Usuário 2

```text
Email: cliente@rock.com
Senha: 123456
```

---

## ▶️ Como Executar o Projeto

### Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### Entrar na pasta

```bash
cd nirvanna-tads-store
```

### Instalar dependências

```bash
npm install
```

### Executar em modo desenvolvimento

```bash
npm run dev
```

### Gerar build de produção

```bash
npm run build
```

### Visualizar build

```bash
npm run preview
```

---

## 📸 Demonstração

O projeto contém as seguintes telas:

* Página Inicial
* Busca de Produtos
* Filtro por Categoria
* Detalhes do Produto
* Login
* Área VIP
* Página 404

---

## 📚 Conceitos Aplicados

### Etapa 1 – Componentização

* Componentes reutilizáveis
* Props
* Composição de componentes
* Renderização de listas

### Etapa 2 – Estado, Hooks e API

* useState
* useEffect
* Hook customizado
* Consumo de API REST
* Tratamento de carregamento e erro

### Etapa 3 – Navegação SPA

* React Router
* Rotas dinâmicas
* Página de detalhes
* Página 404

### Etapa 4 – Autenticação

* Context API
* LocalStorage
* Login e Logout
* Rota protegida

---

## 🎸 Nirvanna TADS Store

*"O ritmo das melhores ofertas."*

Projeto acadêmico desenvolvido para fins educacionais.
