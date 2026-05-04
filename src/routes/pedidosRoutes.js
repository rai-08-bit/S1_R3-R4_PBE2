import { Router } from "express";
import pedidoController from "../controllers/pedidoController.js";

const pedidoRoutes = Router();

pedidoRoutes.post('/', pedidoController.criar);
pedidoRoutes.put('/', pedidoController.atualizar);
pedidoRoutes.get('/', pedidoController.selecionar);
pedidoRoutes.delete('/', pedidoController.deletar);

export default pedidoRoutes;