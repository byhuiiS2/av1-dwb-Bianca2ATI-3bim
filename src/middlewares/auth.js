
import jwt from "jsonwebtoken";

export function verificarToken(req, res, next) {
  const autorizacao = req.headers.authorization;

  if (!autorizacao) {
    return res.status(401).json({
      mensagem: "Token não informado"
    });
  }

  const partes = autorizacao.split(" ");

  if (partes.length !== 2 || partes[0] !== "Bearer") {
    return res.status(401).json({
      mensagem: "Formato do token inválido"
    });
  }

  const token = partes[1];

  try {
    const dadosToken = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.usuarioId = dadosToken.id;

    next();
  } catch (erro) {
    return res.status(401).json({
      mensagem: "Token inválido ou expirado"
    });
  }
}
