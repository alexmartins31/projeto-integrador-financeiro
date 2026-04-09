import { useState } from "react";
import { login } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin() {
    try {
      const data = await login(email, senha);

      if (data.token) {
        localStorage.setItem("token", data.token);
        alert("Login realizado!");
        window.location.reload();
      } else {
        alert("Email ou senha inválidos");
      }
    } catch (error) {
      console.log(error)
      alert("Erro ao conectar com o servidor");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}