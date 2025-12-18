const { credentialsSchema } = require("../schemas/CredentialsSchema");
const {
  UserPrismaFactory,
} = require("../../repositories/prisma/UserPrismaRepository");
const {
  MakeCredentials,
} = require("../../use-cases/factories/makeCredentials");

async function CredentialsController(req, res) {
  try {
    const { email } = credentialsSchema.parse(req.query);

    const repoFactory = new UserPrismaFactory();
    const credentialsFactory = MakeCredentials(repoFactory);

    // Retorna os dados através do e-mail vindo da requisição
    const data = await credentialsFactory.exec({ email });

    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { CredentialsController };
