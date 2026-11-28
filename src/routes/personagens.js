
import express from "express";
import prisma from "../config/prisma.js";
import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

router.use(verificarToken);

router.get("/", async (req, res) => {
  try {
    const personagens = await prisma.personagem.findMany();
    return res.json(personagens);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({
      mensagem: "Erro ao listar personagens"
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        mensagem: "ID inválido"
      });
    }

    const personagem = await prisma.personagem.findUnique({
      where: { id }
    });

    if (!personagem) {
      return res.status(404).json({
        mensagem: "Personagem não encontrado"
      });
    }

    return res.json(personagem);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({
      mensagem: "Erro ao buscar personagem"
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const { nome, especie, personalidade, cor } = req.body;

    if (!nome || !especie || !personalidade || !cor) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios"
      });
    }

    const personagem = await prisma.personagem.create({
      data: {
        nome: nome.trim(),
        especie: especie.trim(),
        personalidade: personalidade.trim(),
        cor: cor.trim()
      }
    });

    return res.status(201).json({
      mensagem: "Personagem cadastrado com sucesso",
      personagem
    });
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({
      mensagem: "Erro ao cadastrar personagem"
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        mensagem: "ID inválido"
      });
    }

    const { nome, especie, personalidade, cor } = req.body;
    const dados = {};

    if (nome !== undefined) dados.nome = nome.trim();
    if (especie !== undefined) dados.especie = especie.trim();
    if (personalidade !== undefined) dados.personalidade = personalidade.trim();
    if (cor !== undefined) dados.cor = cor.trim();

    if (Object.keys(dados).length === 0) {
      return res.status(400).json({
        mensagem: "Informe pelo menos um campo para atualizar"
      });
    }

    const personagem = await prisma.personagem.update({
      where: { id },
      data: dados
    });

    return res.json({
      mensagem: "Personagem atualizado com sucesso",
      personagem
    });
  } catch (erro) {
    if (erro.code === "P2025") {
      return res.status(404).json({
        mensagem: "Personagem não encontrado"
      });
    }

    console.error(erro);
    return res.status(500).json({
      mensagem: "Erro ao atualizar personagem"
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        mensagem: "ID inválido"
      });
    }

    await prisma.personagem.delete({
      where: { id }
    });

    return res.json({
      mensagem: "Personagem excluído com sucesso"
    });
  } catch (erro) {
    if (erro.code === "P2025") {
      return res.status(404).json({
        mensagem: "Personagem não encontrado"
      });
    }

    console.error(erro);
    return res.status(500).json({
      mensagem: "Erro ao excluir personagem"
    });
  }
});

export default router;
