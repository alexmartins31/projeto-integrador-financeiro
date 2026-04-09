import { FastifyRequest, FastifyReply } from "fastify";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { sqlite } from "../db";

const SECRET = "segredo_super_forte";

export async function login(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const { email, senha } = request.body as any;

  const usuario = sqlite
    .prepare("SELECT * FROM usuarios WHERE email = ?")
    .get(email) as any;

  if (!usuario) {
    return reply.status(401).send({ erro: "Usuário não encontrado" });
  }

  // 🔥 AGORA CORRETO
  const senhaValida = await bcrypt.compare(senha, usuario.senha);

  if (!senhaValida) {
    return reply.status(401).send({ erro: "Senha inválida" });
  }

  const token = jwt.sign(
    { id: usuario.id, email: usuario.email },
    SECRET,
    { expiresIn: "1h" }
  );

  return reply.send({ token });
}
