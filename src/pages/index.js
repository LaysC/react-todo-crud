import { useState } from "react";

export default function ToDoApp() {
  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState("");

  // CREATE: Adiciona nova tarefa sem mutar o array original
  const adicionarTarefa = () => {
    if (novaTarefa.trim() === "") return;

    const tarefaObjeto = {
      id: Date.now(), // Gera um ID único simples
      texto: novaTarefa,
      concluida: false,
    };

    setTarefas([...tarefas, tarefaObjeto]); // Spread operator para imutabilidade
    setNovaTarefa(""); // Limpa o input
  };

  // UPDATE: Altera o status usando map() para criar um novo array
  const alternarConcluida = (id) => {
    const tarefasAtualizadas = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return { ...tarefa, concluida: !tarefa.concluida }; // Inverte o status de forma imutável
      }
      return tarefa;
    });
    setTarefas(tarefasAtualizadas);
  };

  // DELETE: Remove a tarefa usando filter()
  const deletarTarefa = (id) => {
    const listaFiltrada = tarefas.filter((tarefa) => tarefa.id !== id);
    setTarefas(listaFiltrada);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial", maxWidth: "450px" }}>
      <h1>Minha Lista de Tarefas</h1>

      {/* Input de Criação */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          placeholder="O que precisa ser feito?"
          style={{ padding: "10px", width: "70%" }}
        />
        <button onClick={adicionarTarefa} style={{ padding: "10px" }}>
          Adicionar
        </button>
      </div>

      {/* READ: Listagem das tarefas */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tarefas.map((tarefa) => (
          <li
            key={tarefa.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
              borderBottom: "1px solid #eee",
              textDecoration: tarefa.concluida ? "line-through" : "none",
              color: tarefa.concluida ? "#888" : "#000",
            }}
          >
            <span 
              onClick={() => alternarConcluida(tarefa.id)} 
              style={{ cursor: "pointer", flexGrow: 1 }}
            >
              {tarefa.texto}
            </span>
            <button 
              onClick={() => deletarTarefa(tarefa.id)} 
              style={{ color: "red", border: "none", background: "none", cursor: "pointer" }}
            >
              Excluir
            </button>
          </li>
        ))}
      </ul>
      
      {tarefas.length === 0 && <p style={{ color: "#999" }}>Nenhuma tarefa pendente.</p>}
    </div>
  );
}