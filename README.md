# 🐾 Adota Pet

Aplicação web para cadastro, visualização, edição e exclusão de pets disponíveis para adoção.

---

## 📌 Sobre o projeto

O **Adota Pet** é uma aplicação front-end que consome uma API REST para gerenciar dados de animais. A interface exibe os pets em formato de cards e permite realizar operações CRUD completas (Create, Read, Update, Delete).

O projeto foi desenvolvido com foco em prática de:
- Manipulação do DOM
- Consumo de APIs com `fetch`
- Organização de dados no front-end
- Experiência básica de usuário (UX)

---

## 🚀 Funcionalidades

- 📋 Listagem de pets (via API)
- ➕ Cadastro de novos pets
- ✏️ Edição de informações
- 🗑️ Exclusão com confirmação
- 💾 Persistência temporária com `localStorage`
- 🖼️ Exibição de imagem, raça, sexo, idade e cor

---

## 🛠️ Tecnologias utilizadas

- HTML5  
- CSS3  
- JavaScript (Vanilla JS)  
- Bootstrap 5  
- Font Awesome  
- API REST (MockAPI)

---

## 🔗 API utilizada
https://6834fb1acd78db2058bff0e6.mockapi.io/api/Pets


### Estrutura do objeto:

json
{
  "id": "1",
  "name": "Rex",
  "foto": "url-da-imagem",
  "raca": "Vira-lata",
  "sexo": "Macho",
  "idade": "2 anos",
  "cor": "Caramelo"
}

## 📂 Estrutura do projeto

📁 adota-pet
├── index.html
├── adote-pet.css
├── adote-pet.js
├── background-body.png
└── pet-care.png

## ⚙️ Como executar o projeto

Clone o repositório:
git clone https://github.com/gabrielalisboadev/adota-pet-crud.git
Acesse a pasta do projeto:
cd adote-pet-crud-main
Abra o arquivo index.html no navegador.

Não é necessário backend local — a aplicação já consome a API online.

## 🧠 Lógica da aplicação

### 🔄 Fluxo principal

fetchData() → Busca os pets na API e renderiza os cards
renderForm() → Abre modal de cadastro
createData() → Envia novo pet (POST)
renderFormEdit(id) → Abre modal com dados preenchidos
updateFormData(id) → Atualiza pet (PUT)
confirmDeleteItem(id, nome) → Modal de confirmação
deleteItem(id) → Remove pet (DELETE)

## 🎨 Interface

Layout em grid responsivo
Cards estilizados com hover
Modais customizados
Animações simples
