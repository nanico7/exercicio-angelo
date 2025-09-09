import express from "express";
import routerUsers from "./router-usuario.js";

const app = express();

app.use(express.json());

app.use("/usuarios", routerUsers);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
