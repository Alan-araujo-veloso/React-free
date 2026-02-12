import React, { useState } from 'react';

function App() {
  const [tarefa, setTarefa] = useState('');
  const [listaTarefas, setListaTarefas] = useState([]);

  const adicionarTarefa = () => {
    if (tarefa.trim() !== '') {
      setListaTarefas([...listaTarefas, tarefa]);
      setTarefa('');
    }
  };

  const removerTarefa = (index) => {
    const novaLista = listaTarefas.filter((_, i) => i !== index);
    setListaTarefas(novaLista);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-900 text-white">
      <h1 className="text-3xl font-bold mb-6">Lista de tarefas</h1>
      <div className="flex">
        <input
          type="text"
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
          placeholder="Digite uma tarefa"
          className="bg-neutral-800 text-white px-4 py-2 rounded-l-md focus:outline-none"
        />
        <button
          onClick={adicionarTarefa}
          className="bg-black text-white px-4 py-2 border border-white rounded-r-full hover:bg-white hover:text-black transition"
        >
          Adicionar
        </button>
      </div>

      <ul className="mt-6 w-full max-w-md space-y-2">
        {listaTarefas.map((item, index) => (
          <li
            key={index}
            className="bg-neutral-800 px-4 py-2 rounded flex justify-between items-center"
          >
            {item}
            <button
              onClick={() => removerTarefa(index)}
              className="text-red-400 hover:text-red-600 font-semibold"
            >
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
