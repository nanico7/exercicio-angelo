import express from "express";
import { chamarApi } from "./middleware.js";
import * as UsuarioController from "./controller-usuario.js";
import { verificarAdm } from "./auth.js";

const routerUsers = express.Router();

routerUsers.use(chamarApi);

routerUsers.get("/", UsuarioController.listarUsuarios);

routerUsers.post("/", verificarAdm, UsuarioController.criarUsuario);

export default routerUsers;
