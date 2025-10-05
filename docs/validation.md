# Documentação do Sistema de Validação

## Classe ValidationError

### Implementação Base

```javascript
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}
```

### Como Funciona

1. **Herança**:
   - Estende a classe nativa `Error`
   - Herda todas as funcionalidades básicas de erro

2. **Construtor**:
   - Recebe a mensagem de erro
   - Define o nome personalizado do erro

### Uso Prático

```javascript
try {
  ValidarUsuario(usuario);
  console.log("Usuário válido!");
} catch (error) {
  if (error instanceof ValidationError) {
    console.log("Erro de validação:");
    console.log(error.message);
  }
}
```

### Benefícios

- **Identificação precisa** de erros de validação
- **Stack trace completo** para depuração
- **Mensagens organizadas** e claras
- **Flexibilidade** para extensões futuras

## Exemplos de Implementação

### No Backend

```javascript
app.post("/api/usuarios", (req, res) => {
  try {
    ValidarUsuario(req.body);
    // Processamento...
  } catch (error) {
    if (error instanceof ValidationError) {
      res.status(400).json({
        erro: true,
        mensagens: error.message.split("\n"),
      });
    } else {
      res.status(500).json({
        erro: true,
        mensagem: "Erro interno do servidor",
      });
    }
  }
});
```

### No Frontend

```javascript
async function salvarUsuario(usuario) {
  try {
    ValidarUsuario(usuario);
    const response = await api.post("/usuarios", usuario);
    return response.data;
  } catch (error) {
    if (error instanceof ValidationError) {
      mostrarErrosNoFormulario(error.message.split("\n"));
    } else {
      notificarErroInesperado(error);
    }
  }
}
```

## Validações Disponíveis

- **Nome**: Não pode ser vazio
- **Email**: Deve ter formato válido (exemplo@dominio.com)
- **Endereço**: Obrigatório
- **Telefone**: Formato brasileiro ((XX) XXXXX-XXXX ou (XX) XXXX-XXXX)
- **Idade**: Deve ser um número válido
- **Senha**: Deve conter pelo menos 8 caracteres, incluindo letras e números <!-- Adicionado conforme melhorias planejadas -->

## Melhores Práticas

1. Sempre utilize try/catch ao chamar `ValidarUsuario`
2. Trate erros de validação separadamente de outros erros
3. Apresente mensagens de erro de forma amigável ao usuário
4. Implemente validação tanto no frontend quanto no backend

## Melhorias Planejadas

- [x] Adicionar validação de senha
- [ ] Implementar validações customizadas por campo
- [ ] Adicionar suporte a validações assíncronas
- [ ] Implementar cache de validações

## Dicas de Desenvolvimento

1. **Tratamento de Erros**:

   ```javascript
   try {
     ValidarUsuario(dadosUsuario);
   } catch (error) {
     if (error instanceof ValidationError) {
       // Trata erros de validação
     } else {
       // Trata outros tipos de erro
     }
   }
   ```

2. **Extensão da Classe**:

   ```javascript
   class ValidationError extends Error {
     constructor(message, field) {
       super(message);
       this.name = "ValidationError";
       this.field = field; // Campo adicional para identificar o campo inválido
     }
   }
   ```

## Suporte e Manutenção

Para adicionar ou modificar validações, edite o arquivo `Validate.js` no diretório `js`.

---

