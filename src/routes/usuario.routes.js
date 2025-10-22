import express from "express";
import { atualizarUsuario, criarUsuario, deletarUsuario, listarUsuarios, obterUsuario } from "../controllers/usuario.controller.js";

const router = express.Router();

// /usuario
router.get("/", listarUsuarios);
router.post("/", criarUsuario);
router.get("/:id", obterUsuario);
router.put("/:id", atualizarUsuario);
router.delete("/:id", deletarUsuario);

export default router;