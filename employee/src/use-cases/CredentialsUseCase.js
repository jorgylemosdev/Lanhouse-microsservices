class CredentialsUseCase {
  #userPrismaRepository;

  constructor(userPrismaRepository) {
    this.#userPrismaRepository = userPrismaRepository;
  }

  async exec(data) {
    // Verifica, no banco de ados, se o usuário existe através do e-mail.
    const user = await this.#userPrismaRepository.findEmail(data.email);

    if (!user) {
      // Se não existe, retorna o erro.
      throw new Error("Usuário não existe");
    }

    return {
      id: user.id,
      email: user.email,
      hashPwd: user.password,
    };
  }
}

module.exports = { CredentialsUseCase };
