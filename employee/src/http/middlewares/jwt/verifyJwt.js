const {
  jwtVerifySchema,
} = require("../../../../../auth/src/http/schemas/JWTVerifySchema");
const jwt = require("jsonwebtoken");

/**
 * Faz a verificação do Token vinda do frontend
 * quando uma rota privada é acessada e essa
 * requisita dados sensíveis.
 * */
const verifyJwt = (req, res, next) => {
  try {
    const result = jwtVerifySchema.safeParse(req.cookies); // Captura o cookie

    if (!result.success) {
      // Se não houver cookie retorna o erro
      res.status(401).json({
        error: new Error("Cookie inválido"),
      });

      throw new Error("Cookie inválido");
    }

    // Busca o token de acesso
    const { accessToken } = result.data;

    // Verifica se o token é válido
    const userData = jwt.verify(accessToken, env.JWT_SECRET, {
      complete: true,
    });

    // Caso não haja dados, retorna o erro.
    if (!userData) {
      throw new Error("Não há nenhum dado");
    }

    // req.user recebe os dados do usuário e pode ser utilizado à frente
    req.user = userData;

    next();
  } catch (err) {
    res.status(400).json({
      err: err.message,
      status: 400,
    });
  }
};

module.exports = { verifyJwt };
