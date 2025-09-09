export const verificarAdm = (req, res, next) => {
  const { tipoUser } = req.body;

  if (tipoUser && tipoUser.toLowerCase() === "admin") {
    console.log("Acesso liberado para administrador ✅");
    return next();
  }

  return res.status(403).json({
    erro: "Acesso negado: apenas administradores podem acessar esta rota.",
  });
};
