let categorias = {};
let categoriaAtual = null;

function atualizarCategorias() {
  const select = document.getElementById("categoriaSelect");
  select.innerHTML = "";

  for (let nome in categorias) {
    let option = document.createElement("option");
    option.value = nome;
    option.textContent = nome;
    select.appendChild(option);
  }

  if (!categoriaAtual && Object.keys(categorias).length > 0) {
    categoriaAtual = Object.keys(categorias)[0];
  }

  select.value = categoriaAtual;
}

document
  .getElementById("categoriaSelect")
  .addEventListener("change", function () {
    categoriaAtual = this.value;
  });

function adicionarCategoria() {
  let nome = prompt("Nome da nova categoria:");
  if (nome && !categorias[nome]) {
    categorias[nome] = [];
    categoriaAtual = nome;
    atualizarCategorias();
  }
}

function editarCategoria() {
  if (!categoriaAtual) return;
  let novoNome = prompt("Novo nome da categoria:", categoriaAtual);
  if (novoNome && !categorias[novoNome]) {
    categorias[novoNome] = categorias[categoriaAtual];
    delete categorias[categoriaAtual];
    categoriaAtual = novoNome;
    atualizarCategorias();
    renderizarTarefas();
  }
}

function excluirCategoria() {
  if (!categoriaAtual) return;
  if (confirm("Deseja excluir esta categoria?")) {
    delete categorias[categoriaAtual];
    categoriaAtual = Object.keys(categorias)[0] || null;
    atualizarCategorias();
    renderizarTarefas();
  }
}

function adicionarTarefa() {
  let input = document.getElementById("novaTarefa");
  let texto = input.value.trim();

  if (texto && categoriaAtual) {
    categorias[categoriaAtual].push({
      texto: texto,
      concluida: false,
      categoria: categoriaAtual,
    });
    input.value = "";
    renderizarTarefas();
  }
}

function renderizarTarefas() {
  const lista = document.getElementById("listaTarefas");
  lista.innerHTML = "";

  for (let categoria in categorias) {
    categorias[categoria].forEach((tarefa, index) => {
      let li = document.createElement("li");

      let topo = document.createElement("div");
      topo.className = "tarefa-topo";

      let texto = document.createElement("div");

      let status = tarefa.concluida
        ? `<span class="status-finalizado">
                    <i class="fas fa-check-circle"></i> Finalizado
                   </span>`
        : `<span class="status-pendente">
                    <i class="fas fa-exclamation-triangle"></i> Pendente
                   </span>`;

      texto.innerHTML = `
                <strong>${tarefa.texto}</strong><br>
                Categoria: ${categoria} <br>
                ${status}
            `;

      let botoes = document.createElement("div");
      botoes.className = "tarefa-botoes";

      let checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = tarefa.concluida;
      checkbox.onclick = () => {
        tarefa.concluida = !tarefa.concluida;
        renderizarTarefas();
      };

      let btnEditar = document.createElement("button");
      btnEditar.textContent = "Editar";
      btnEditar.onclick = () => {
        let novoTexto = prompt("Editar tarefa:", tarefa.texto);
        if (novoTexto) {
          tarefa.texto = novoTexto;
          renderizarTarefas();
        }
      };

      let btnExcluir = document.createElement("button");
      btnExcluir.textContent = "Excluir";
      btnExcluir.onclick = () => {
        categorias[categoria].splice(index, 1);
        renderizarTarefas();
      };

      botoes.appendChild(checkbox);
      botoes.appendChild(btnEditar);
      botoes.appendChild(btnExcluir);

      topo.appendChild(texto);
      topo.appendChild(botoes);

      li.appendChild(topo);
      lista.appendChild(li);
    });
  }
}

// Categoria padrão
categorias["Geral"] = [];
categoriaAtual = "Geral";
atualizarCategorias();
renderizarTarefas();
