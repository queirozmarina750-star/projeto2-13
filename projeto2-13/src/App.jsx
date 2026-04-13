import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "https://imdb.iamidiotareyoutoo.com/search";

function App() {
  const [busca, setBusca] = useState("");
  const [resultados, setResultados] = useState([]);
  const [detalhes, setDetalhes] = useState(null);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    const ultimaBusca = localStorage.getItem("ultimaBusca");
    if (ultimaBusca) {
      setBusca(ultimaBusca);
    }
  }, []);

  async function buscarFilmes() {
    if (!busca) return;

    setMensagem("🔄 Carregando...");
    setResultados([]);
    setDetalhes(null);

    try {
      const res = await fetch(`${API_URL}?q=${encodeURIComponent(busca)}`);
      const data = await res.json();

      if (!data.description || data.description.length === 0) {
        setMensagem("❌ Nenhum resultado encontrado.");
        return;
      }

      setMensagem("");
      setResultados(data.description);
      localStorage.setItem("ultimaBusca", busca);

    } catch (erro) {
      setMensagem("⚠️ Erro ao buscar dados.");
      console.error(erro);
    }
  }

  async function buscarDetalhes(id) {
    setDetalhes("carregando");

    try {
      const res = await fetch(`${API_URL}?tt=${id}`);
      const data = await res.json();
      setDetalhes(data);
    } catch (erro) {
      setDetalhes(null);
      setMensagem("Erro ao carregar detalhes.");
    }
  }

  function limpar() {
    setBusca("");
    setResultados([]);
    setDetalhes(null);
    setMensagem("");
  }

  return (
    <div className="app">
      <h1>🎬 Busca de Filmes</h1>

      <div className="busca">
        <input
          type="text"
          placeholder="Digite um filme..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <button onClick={buscarFilmes}>Buscar</button>
        <button onClick={limpar}>Limpar</button>
      </div>

      <p>{mensagem}</p>

      <div className="resultados">
        {resultados.map((item) => (
          <div
            key={item["#IMDB_ID"]}
            className="card"
            onClick={() => buscarDetalhes(item["#IMDB_ID"])}
          >
            <img
              src={
                item["#IMG_POSTER"] ||
                "https://via.placeholder.com/200x300"
              }
              alt={item["#TITLE"]}
            />
            <h3>{item["#TITLE"]}</h3>
            <p>{item["#YEAR"]}</p>
            <p>{item["#ACTORS"] || "Sem atores"}</p>
          </div>
        ))}
      </div>

      <div className="detalhes">
        {detalhes === "carregando" && <p>🔄 Carregando detalhes...</p>}

        {detalhes && detalhes !== "carregando" && (
          <>
            <h2>{detalhes.name}</h2>
            <img src={detalhes.image} alt={detalhes.name} />
            <p>{detalhes.description}</p>
            <a href={detalhes.url} target="_blank">
              Ver no IMDb
            </a>
          </>
        )}
      </div>
    </div>
  );
}

export default App;