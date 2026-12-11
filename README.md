# 🖼️ Masonry Gallery

Hello, world! 👋 O projeto está hospedado e pode ser acessado <a href="https://masonry-gallery-gold.vercel.app" target="_blank">clicando aqui.</a>

Projeto desenvolvido como parte de um desafio técnico de Front-End, com o objetivo de criar uma galeria de imagens dinâmica e responsiva, permitindo explorar, pesquisar e visualizar imagens utilizando a API do Unsplash.

## Funcionalidades

- Exibição de imagens em layout Masonry.
- Busca de imagens para filtrar os resultados.
- Carregamento de mais imagens através de um botão.
- Visualização dos detalhes de uma imagem em modal.
- Navegação entre a galeria e os detalhes utilizando React Router.
- Adição de imagens diretamente do computador.
- Exibição das imagens adicionadas pelo usuário junto às imagens da galeria.
- Integração com a API do Unsplash.


## Tecnologias

- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Unsplash API

## Visão técnica

A aplicação foi desenvolvida utilizando componentes funcionais do React, com foco em componentização e reutilização de código.

A integração com a API do Unsplash permite buscar e exibir imagens dinamicamente. A funcionalidade de busca possibilita filtrar os resultados, enquanto o botão de carregamento permite adicionar novas imagens à galeria.

Também foi implementada a funcionalidade de upload de imagens locais, permitindo que o usuário selecione arquivos diretamente do computador e visualize essas imagens junto às demais na galeria.

As imagens adicionadas localmente são mantidas apenas durante a sessão da aplicação, não sendo armazenadas permanentemente. Portanto, elas desaparecem ao atualizar ou recarregar a página.

O React Router DOM foi utilizado para gerenciar a navegação entre a galeria e a visualização dos detalhes das imagens, apresentada em formato de modal.

O Tailwind CSS foi utilizado para estilização da interface e construção de um layout responsivo.

## Como executar o projeto

**Pré-requisitos**

- Node.js instalado.
- npm instalado.

1. **Clone o repositório**

git clone https://github.com/andrenanni/masonry-gallery.git

2. **Acesse a pasta do projeto**

cd masonry-gallery

3. **Instale as dependências**

- *Node.js (versão 22 ou superior).*

npm install

4. **Configure a API do Unsplash**

*Para utilizar a aplicação localmente, é necessário possuir uma chave de acesso da API do Unsplash.*

1.Acesse Unsplash Developers.

2.Crie uma conta ou entre na sua conta existente.

3.Registre uma aplicação para obter sua própria Access Key.

4.Crie um arquivo .env na raiz do projeto.

5.Adicione sua chave de acesso: **UNSPLASH_ACCESS_KEY=sua_chave_de_acesso**

  Substitua sua_chave_de_acesso pela chave obtida no Unsplash.

Importante: o arquivo .env contém suas credenciais e não deve ser enviado ao GitHub.

4. **Execute a aplicação**

npm run dev

Acesse o endereço disponibilizado no terminal.

## 🎨 Rascunho feito no Figma com algumas referências<a href="https://www.figma.com/design/kF2s1p3fBJpL00kqgimbzh/Projeto-desafio-t%C3%A9cnico---Front-end?node-id=0-1&t=ZycZ1typpjwkPvBi-1" target="_blank"> aqui</a>
