class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

export const ValidarUsuario = (usuario) => {
  const erros = [];

  if (!usuario.nome?.trim()) erros.push("O nome é obrigatório");
  if (!validarEmail(usuario.email)) erros.push("O email é inválido");
  if (!validarEndereco(usuario.endereco)) erros.push("O endereço é obrigatório");
  if (!validarTelefone(usuario.telefone)) erros.push("O telefone é inválido");
  if (!validarIdade(usuario.idade)) erros.push("A idade é inválida");

  if (erros.length > 0) throw new ValidationError(erros.join("\n"));
  return true;
};

export const validarTelefone = (telefone) => {
  const telefoneRegex = /^\(\d{2}\) \d{4,5}-\d{4}$/;
  return telefoneRegex.test(telefone);
};

export const validarEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validarEndereco = (endereco) => !!endereco.trim();

const validarIdade = (idade) => !(isNaN(idade) || idade < 0 || idade > 120);

export { ValidationError };
