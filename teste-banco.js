import prisma from "./src/config/prisma.js";

try {
  await prisma.$connect();

  console.log("Conexão com o banco realizada com sucesso!");

  const personagens = await prisma.personagem.findMany();
  const usuarios = await prisma.usuario.findMany();

  console.log("Personagens:", personagens);
  console.log("Usuários:", usuarios);
} catch (erro) {
  console.error("Erro ao conectar ao banco:", erro);
} finally {
  await prisma.$disconnect();
}