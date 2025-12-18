const { _env } = require("../../lib/env");

const internalCrendetials = (req, res, next) => {
  //Pega o token dado na requisição.
  const token = req.headers["x-internal-token"];

  // Se nao houver token, retorna o erro.
  if (!token) {
    return res.status(401).json({ message: "Token interno não fornecido" });
  }

  // Se o token não for igual ao SECRET no .env, retorna o erro.
  if (token !== _env.INTERNAL_SECRET_KEY) {
    return res.status(403).json({ message: "Token interno inválido" });
  }

  next();
};

module.exports = { internalCrendetials };
