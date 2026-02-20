import { FastifyInstance } from "fastify";
import { criar, listar, resumo } from "../controllers/transacao.controller";
import { verifyToken } from "../middlewares/auth.middleware";


export async function transacaoRoutes(app: FastifyInstance) {
 app.post("/transacoes", { preHandler: verifyToken }, criar);
  app.get("/transacoes", { preHandler: verifyToken }, listar);
  app.get("/resumo", { preHandler: verifyToken }, resumo);

}
