let usuarios = [];
let proximoId = 1;

export const listarUsuarios = (req, res) => {
  return res.json(usuarios);
};

export const criarUsuario = (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      erro: "Preencha os campos obrigatórios: nome e email.",
    });
  }

  const novoUsuario = {
    id: proximoId++,
    nome,
    email,
  };

  usuarios = [...usuarios, novoUsuario];

  return res.status(201).json(novoUsuario);
};
