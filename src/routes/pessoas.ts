import { Router } from "express";
import {
  criarPessoa,
  buscarPessoaPorId,
  buscarPessoasPorTermo,
  atualizarPessoa,
  deletarPessoa,
} from "../controllers/pessoasController";

const router = Router();

router.get("/", buscarPessoasPorTermo);
router.get("/:id", buscarPessoaPorId);
router.post("/", criarPessoa);
router.put("/:id", atualizarPessoa);
router.delete("/:id", deletarPessoa);

export default router;
