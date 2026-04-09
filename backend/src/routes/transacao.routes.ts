import { FastifyInstance } from "fastify";
import { criar, listar, resumo, atualizar, remover } from "../controllers/transacao.controller";
import { verifyToken } from "../middlewares/auth.middleware";


export async function transacaoRoutes(app: FastifyInstance) {
  app.post("/transacoes", { preHandler: verifyToken }, criar);
  app.get("/transacoes", { preHandler: verifyToken }, listar);
  app.get("/resumo", { preHandler: verifyToken }, resumo);
  app.put("/transacoes/:id", { preHandler: verifyToken }, atualizar);
  app.delete("/transacoes/:id", { preHandler: verifyToken }, remover);
}
