import { Request, Response } from "express";
import prisma from "../database/prismaClient";
import { pessoaSchema } from "../validators/pessoasValidator";

export async function criarPessoa(req: Request, res: Response) {
  try {
    const body = pessoaSchema.safeParse(req.body);

    if (!body.success) {
      res.status(422).json({ erro: "Campos inválidos", detalhes: body.error.issues });
      return;
    }

    const { apelido, nome, nascimento, stack } = body.data;

    const existe = await prisma.pessoa.findUnique({ where: { apelido } });
    if (existe) {
      res.status(422).json({ erro: "Apelido já está em uso" });
      return;
    }

    const pessoa = await prisma.pessoa.create({
      data: {
        apelido,
        nome,
        nascimento,
        stack: stack ? JSON.stringify(stack) : null,
      },
    });

    res.status(201).json({
      id: pessoa.id,
      apelido: pessoa.apelido,
      nome: pessoa.nome,
      nascimento: pessoa.nascimento,
      stack: pessoa.stack ? JSON.parse(pessoa.stack) : null,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({ erro: "Erro ao criar pessoa" });
  }
}

export async function buscarPessoaPorId(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ erro: "ID inválido" });
      return;
    }

    const pessoa = await prisma.pessoa.findUnique({ where: { id } });

    if (!pessoa) {
      res.status(404).json({ erro: "Pessoa não encontrada" });
      return;
    }

    res.json({
      id: pessoa.id,
      apelido: pessoa.apelido,
      nome: pessoa.nome,
      nascimento: pessoa.nascimento,
      stack: pessoa.stack ? JSON.parse(pessoa.stack) : null,
    });
  } catch (error) {
    res.status(400).json({ erro: "Erro ao buscar pessoa" });
  }
}

export async function buscarPessoasPorTermo(req: Request, res: Response) {
  try {
    const termo = req.query.t as string;

    if (!termo) {
      res.status(400).json({ erro: "O parâmetro 't' é obrigatório" });
      return;
    }

    const pessoas = await prisma.pessoa.findMany({
      where: {
        OR: [
          { apelido: { contains: termo } },
          { nome: { contains: termo } },
          { stack: { contains: termo } },
        ],
      },
    });

    const lista = pessoas.map((p) => ({
      id: p.id,
      apelido: p.apelido,
      nome: p.nome,
      nascimento: p.nascimento,
      stack: p.stack ? JSON.parse(p.stack) : null,
    }));

    res.json(lista);
  } catch (error) {
    console.log(error);
    res.status(400).json({ erro: "Erro ao buscar pessoas" });
  }
}

export async function atualizarPessoa(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ erro: "ID inválido" });
      return;
    }

    const body = pessoaSchema.safeParse(req.body);

    if (!body.success) {
      res.status(422).json({ erro: "Campos inválidos", detalhes: body.error.issues });
      return;
    }

    const { apelido, nome, nascimento, stack } = body.data;

    const pessoaExiste = await prisma.pessoa.findUnique({ where: { id } });
    if (!pessoaExiste) {
      res.status(404).json({ erro: "Pessoa não encontrada" });
      return;
    }

    // checa se o apelido já ta em uso por outra pessoa
    const apelidoEmUso = await prisma.pessoa.findUnique({ where: { apelido } });
    if (apelidoEmUso && apelidoEmUso.id !== id) {
      res.status(422).json({ erro: "Apelido já está em uso" });
      return;
    }

    const pessoa = await prisma.pessoa.update({
      where: { id },
      data: {
        apelido,
        nome,
        nascimento,
        stack: stack ? JSON.stringify(stack) : null,
      },
    });

    res.json({
      id: pessoa.id,
      apelido: pessoa.apelido,
      nome: pessoa.nome,
      nascimento: pessoa.nascimento,
      stack: pessoa.stack ? JSON.parse(pessoa.stack) : null,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({ erro: "Erro ao atualizar pessoa" });
  }
}

export async function deletarPessoa(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ erro: "ID inválido" });
      return;
    }

    const pessoa = await prisma.pessoa.findUnique({ where: { id } });
    if (!pessoa) {
      res.status(400).json({ erro: "Pessoa não encontrada" });
      return;
    }

    await prisma.pessoa.delete({ where: { id } });

    res.status(204).send();
  } catch (error) {
    res.status(400).json({ erro: "Erro ao deletar pessoa" });
  }
}
