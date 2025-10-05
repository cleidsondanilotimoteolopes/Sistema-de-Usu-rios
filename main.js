import { ValidationError, ValidarUsuario } from "./js/Validate.js";
import {
  listarUsuarios,
  adicionarUsuario,
  atualizarUsuario,
  removerUsuario,
  obterUsuario
} from "./js/Crud.js";

const form = document.querySelector("#userForm");
const userList = document.querySelector("#userList");

let editIndex = null; // guarda o índice do usuário que está sendo editado (null = novo usuário)

// Recarrega a tabela de usuários exibindo os dados do localStorage
const renderTabela = () => {
  userList.innerHTML = ""; // limpa a tabela antes de preencher novamente
  const usuarios = listarUsuarios(); // busca todos os usuários salvos

  usuarios.forEach((usuario, index) => {
    const row = document.createElement("tr"); // cria uma nova linha para cada usuário
    row.innerHTML = `
      <td>${usuario.nome}</td>
      <td>${usuario.email}</td>
      <td>${usuario.endereco}</td>
      <td>${usuario.telefone}</td>
      <td>${usuario.idade}</td>
      <td>
        <button class="edit-btn" data-index="${index}">Editar</button>
        <button class="delete-btn" data-index="${index}">Excluir</button>
      </td>
    `;
    userList.appendChild(row);
  });
};

// Retorna os dados preenchidos no formulário como um objeto "usuario"
const getFormData = () => ({
  nome: form.nome.value.trim(),
  email: form.email.value.trim(),
  endereco: form.endereco.value.trim(),
  telefone: form.telefone.value.trim(),
  idade: parseInt(form.idade.value, 10),
});

// Limpa o formulário e restaura o botão para o estado original (adicionar)
const resetForm = () => {
  form.reset();
  editIndex = null; // volta para o modo de "novo usuário"
  form.querySelector("button[type='submit']").textContent = "Adicionar Usuário";
};

// Evento acionado ao enviar o formulário (adicionar ou atualizar usuário)
form.addEventListener("submit", (e) => {
  e.preventDefault(); // impede o recarregamento da página
  const usuario = getFormData(); // obtém os dados do formulário

  try {
    // valida os dados usando a função de validação separada
    ValidarUsuario(usuario);

    if (editIndex !== null) {
      // se há um índice definido, significa que estamos editando
      atualizarUsuario(editIndex, usuario);
      alert("Usuário atualizado com sucesso!");
    } else {
      // caso contrário, estamos adicionando um novo usuário
      adicionarUsuario(usuario);
      alert("Usuário adicionado com sucesso!");
    }

    resetForm();     // limpa o formulário
    renderTabela();  // recarrega a tabela para mostrar as mudanças

  } catch (error) {
    // exibe mensagens de erro amigáveis ao usuário
    if (error instanceof ValidationError) {
      alert("Erro de validação:\n" + error.message);
    } else {
      console.error(error);
      alert("Ocorreu um erro ao processar o usuário.");
    }
  }
});

// Detecta cliques nos botões "Editar" ou "Excluir" dentro da tabela
userList.addEventListener("click", (e) => {
  const index = parseInt(e.target.getAttribute("data-index"), 10);

  // Se o botão clicado for "Editar"
  if (e.target.classList.contains("edit-btn")) {
    const usuario = obterUsuario(index); // busca o usuário pelo índice

    // preenche os campos do formulário com os dados do usuário
    form.nome.value = usuario.nome;
    form.email.value = usuario.email;
    form.endereco.value = usuario.endereco;
    form.telefone.value = usuario.telefone;
    form.idade.value = usuario.idade;

    editIndex = index; // define que estamos em modo de edição
    form.querySelector("button[type='submit']").textContent = "Salvar Alterações";
  }

  // Se o botão clicado for "Excluir"
  if (e.target.classList.contains("delete-btn")) {
    if (confirm("Tem certeza que deseja excluir este usuário?")) {
      try {
        removerUsuario(index);  // remove o usuário da lista
        renderTabela();         // atualiza a tabela
        alert("Usuário excluído com sucesso!");
      } catch (error) {
        console.error(error);
        alert("Ocorreu um erro ao excluir o usuário.");
      }
    }
  }
});

// Ao carregar a página, a tabela é renderizada com os dados existentes
document.addEventListener("DOMContentLoaded", renderTabela);
