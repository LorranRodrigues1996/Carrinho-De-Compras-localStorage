import express from "express";
import { addProduto, getProduto, listProduto } from "../controllers/produtoController.js";

const router = express.Router();

router.post("/addProduto", addProduto)
router.get('/', listProduto)
router.get('/:id', getProduto)


export default router;