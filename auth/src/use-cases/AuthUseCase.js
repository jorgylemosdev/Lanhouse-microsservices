const { comparePwd } = require("../utils/comparePwd");

class AuthUseCase {
  #employeeRepository;

  constructor(employeeRepository) {
    this.#employeeRepository = employeeRepository;
  }

  async exec(data) {
    // Verifica se o usuário existe através do e-mail
    const user = await this.#employeeRepository.findEmail(data.email);

    if (!user) {
      // Caso não exista, mostra como inexistente
      throw new Error("O usuário não existe");
    }

    /**
     * Compara a senha enviado pelo usuário no frontend com a criptograda
     * e caso a senhas coincidam, irá retornar os dados.
     */
    const password_is_match = await comparePwd(data.password, user.password);

    if (!password_is_match) {
      throw new Error("Senhas não coincidem");
    }

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        password: undefined,
      },
    };
  }
}

module.exports = {
  AuthUseCase,
};
