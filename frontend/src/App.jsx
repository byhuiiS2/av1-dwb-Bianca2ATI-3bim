
import { useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [modo, setModo] = useState("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [token, setToken] = useState("");
  const [personagens, setPersonagens] = useState([]);
  const [mensagem, setMensagem] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const [novoPersonagem, setNovoPersonagem] = useState({
    nome: "",
    especie: "",
    personalidade: "",
    cor: ""
  });

  async function cadastrarUsuario(e) {
    e.preventDefault();
    setMensagem("");

    try {
      await api.post("/usuarios", { nome, email, senha });
      setMensagem("Cadastro realizado! Agora faça login.");
      setModo("login");
    } catch (erro) {
      setMensagem(erro.response?.data?.mensagem || "Erro ao cadastrar usuário.");
    }
  }

  async function fazerLogin(e) {
    e.preventDefault();
    setMensagem("");

    try {
      const resposta = await api.post("/login", { email, senha });
      const novoToken = resposta.data.token;
      setToken(novoToken);
      api.defaults.headers.common.Authorization = `Bearer ${novoToken}`;
      await listarPersonagens(novoToken);
    } catch (erro) {
      setMensagem(erro.response?.data?.mensagem || "Erro ao fazer login.");
    }
  }

  async function listarPersonagens(tokenAtual = token) {
    try {
      const resposta = await api.get("/personagens", {
        headers: { Authorization: `Bearer ${tokenAtual}` }
      });
      setPersonagens(resposta.data);
      setMensagem("");
    } catch (erro) {
      setMensagem(erro.response?.data?.mensagem || "Erro ao listar personagens.");
    }
  }

  function limparFormulario() {
    setNovoPersonagem({
      nome: "",
      especie: "",
      personalidade: "",
      cor: ""
    });
    setEditandoId(null);
  }

  async function salvarPersonagem(e) {
    e.preventDefault();
    setMensagem("");

    try {
      if (editandoId !== null) {
        await api.put(`/personagens/${editandoId}`, novoPersonagem);
        setMensagem("Personagem atualizado com sucesso!");
      } else {
        await api.post("/personagens", novoPersonagem);
        setMensagem("Personagem cadastrado com sucesso!");
      }

      limparFormulario();
      await listarPersonagens();
    } catch (erro) {
      setMensagem(erro.response?.data?.mensagem || "Erro ao salvar personagem.");
    }
  }

  function editarPersonagem(personagem) {
    setNovoPersonagem({
      nome: personagem.nome,
      especie: personagem.especie,
      personalidade: personagem.personalidade,
      cor: personagem.cor
    });

    setEditandoId(personagem.id);
    setMensagem("");
  }

  async function excluirPersonagem(id) {
    try {
      await api.delete(`/personagens/${id}`);
      await listarPersonagens();
      setMensagem("Personagem excluído com sucesso!");
    } catch (erro) {
      setMensagem(erro.response?.data?.mensagem || "Erro ao excluir personagem.");
    }
  }

  function sair() {
    setToken("");
    setPersonagens([]);
    delete api.defaults.headers.common.Authorization;
    setModo("login");
    setMensagem("Você saiu da sua conta.");
  }

  if (!token) {
    return (
      <main className="container">
        <section className="painel">
          <h1>Hello Kitty API</h1>
          <p>Entre ou crie sua conta para acessar os personagens.</p>

          <div className="abas">
            <button onClick={() => setModo("login")}>Login</button>
            <button onClick={() => setModo("cadastro")}>Cadastro</button>
          </div>

          <form onSubmit={modo === "login" ? fazerLogin : cadastrarUsuario}>
            {modo === "cadastro" && (
              <input
                placeholder="Nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />

            <button type="submit">
              {modo === "login" ? "Entrar" : "Cadastrar"}
            </button>
          </form>

          {mensagem && <p className="mensagem">{mensagem}</p>}
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <section className="painel personagens">
        <h1>Hello Kitty API</h1>
        <p>Gerenciamento de personagens</p>

        <button className="sair" onClick={sair}>Sair</button>

        <h2>{editandoId !== null ? "Editar personagem" : "Cadastrar personagem"}</h2>

        <form onSubmit={salvarPersonagem}>
          <input
            placeholder="Nome"
            value={novoPersonagem.nome}
            onChange={(e) => setNovoPersonagem({ ...novoPersonagem, nome: e.target.value })}
            required
          />
          <input
            placeholder="Espécie"
            value={novoPersonagem.especie}
            onChange={(e) => setNovoPersonagem({ ...novoPersonagem, especie: e.target.value })}
            required
          />
          <input
            placeholder="Personalidade"
            value={novoPersonagem.personalidade}
            onChange={(e) => setNovoPersonagem({ ...novoPersonagem, personalidade: e.target.value })}
            required
          />
          <input
            placeholder="Cor"
            value={novoPersonagem.cor}
            onChange={(e) => setNovoPersonagem({ ...novoPersonagem, cor: e.target.value })}
            required
          />

          <button type="submit">
            {editandoId !== null ? "Salvar alterações" : "Adicionar personagem"}
          </button>

          {editandoId !== null && (
            <button type="button" onClick={limparFormulario}>
              Cancelar edição
            </button>
          )}
        </form>

        <h2>Personagens cadastrados</h2>

        {personagens.length === 0 ? (
          <p>Nenhum personagem cadastrado.</p>
        ) : (
          <div className="lista">
            {personagens.map((personagem) => (
              <article className="personagem" key={personagem.id}>
                <h3>{personagem.nome}</h3>
                <p>Espécie: {personagem.especie}</p>
                <p>Personalidade: {personagem.personalidade}</p>
                <p>Cor: {personagem.cor}</p>

                <button onClick={() => editarPersonagem(personagem)}>
                  Editar
                </button>

                <button onClick={() => excluirPersonagem(personagem.id)}>
                  Excluir
                </button>
              </article>
            ))}
          </div>
        )}

        {mensagem && <p className="mensagem">{mensagem}</p>}
      </section>
    </main>
  );
}

export default App;
