import "dotenv/config";
import express from "express";
import cors from "cors";
import prisma from "./src/config/prisma.js";

import personagensRoutes from "./src/routes/personagens.js";
import usuariosRoutes, { fazerLogin } from "./src/routes/usuarios.js";
import uploadRoutes from "./src/routes/upload.js";
import { configurarSwagger } from "./src/docs/swagger.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());
configurarSwagger(app);

app.get("/", (req, res) => {
  res.json({
    mensagem: "API da Hello Kitty funcionando!"
  });
});

app.use("/personagens", personagensRoutes);
app.use("/usuarios", usuariosRoutes);
app.post("/login", fazerLogin);
app.use("/upload", uploadRoutes);

async function iniciarServidor() {
  try {
    await prisma.$connect();

    console.log("Conexão com o banco realizada com sucesso!");

    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  } catch (erro) {
    console.error("Erro ao iniciar o servidor:", erro);
    await prisma.$disconnect();
    process.exit(1);
  }
}

iniciarServidor();
