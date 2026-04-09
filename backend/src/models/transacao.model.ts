import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const transacoes = sqliteTable("transacoes", {
  id: text("id").primaryKey(),
  tipo: text("tipo").notNull(), // entrada | saida
  valor: integer("valor").notNull(),
  motivo: text("motivo").notNull(),
  data: text("data").notNull(),
  createdAt: text("created_at").default(new Date().toISOString())
});
