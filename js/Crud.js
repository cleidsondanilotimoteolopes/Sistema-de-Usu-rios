import { STORAGE_KEY } from "./config.js";

export const listarUsuarios = () => {
  const usuarios = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  return usuarios;
};

export const adicionarUsuario = (usuario) => {
  const usuarios = listarUsuarios();
  usuarios.push(usuario);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
};

export const atualizarUsuario = (index, usuarioAtualizado) => {
  const usuarios = listarUsuarios();
  if (index < 0 || index >= usuarios.length) {
    throw new Error("Índice inválido");
  }
  usuarios[index] = usuarioAtualizado;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
};

export const removerUsuario = (index) => {
  const usuarios = listarUsuarios();
  if (index < 0 || index >= usuarios.length) {
    throw new Error("Índice inválido");
  }
  usuarios.splice(index, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
};

export const obterUsuario = (index) => {
  const usuarios = listarUsuarios();
  if (index < 0 || index >= usuarios.length) {
    throw new Error("Índice inválido");
  }
  return usuarios[index];
};

export const buscarUsuario = (predicate) => {
  const usuarios = listarUsuarios();
  return usuarios.find(predicate);
};
