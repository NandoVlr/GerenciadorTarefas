const api = "http://localhost:8080/tarefas";

let editandoId = null;

// CARREGAR

function carregarTarefas(){

    fetch(api)
        .then(res => res.json())
        .then(data => renderizarTarefas(data));
}

// DASHBOARD

function atualizarDashboard(tarefas){

    document.getElementById("total").innerText =
        tarefas.length;

    document.getElementById("pendentes").innerText =
        tarefas.filter(t => t.status === "PENDENTE").length;

    document.getElementById("andamento").innerText =
        tarefas.filter(t => t.status === "ANDAMENTO").length;

    document.getElementById("concluidas").innerText =
        tarefas.filter(t => t.status === "CONCLUIDA").length;
}

// RENDER

function renderizarTarefas(data){

    atualizarDashboard(data);

    const lista = document.getElementById("lista");

    lista.innerHTML = "";

    if(data.length === 0){

        lista.innerHTML =
            "<p>Nenhuma tarefa encontrada.</p>";

        return;
    }

    data.forEach(tarefa => {

        const prioridadeClasse =
            tarefa.prioridade.toLowerCase();

        let statusClasse = "";

        if(tarefa.status === "PENDENTE"){
            statusClasse = "pendente";
        }

        if(tarefa.status === "ANDAMENTO"){
            statusClasse = "andamento";
        }

        if(tarefa.status === "CONCLUIDA"){
            statusClasse = "concluida";
        }

        lista.innerHTML += `

            <div class="tarefa ${prioridadeClasse}">

                <h3>${tarefa.titulo}</h3>

                <p>${tarefa.descricao}</p>

                <p>
                    <strong>Prioridade:</strong>
                    ${tarefa.prioridade}
                </p>

                <span class="status ${statusClasse}">
                    ${tarefa.status}
                </span>

                <div class="acoes">

                    <button class="btn-editar"
                            onclick="editar(${tarefa.id})">
                        Editar
                    </button>

                    <button class="btn-delete"
                            onclick="deletar(${tarefa.id})">
                        Excluir
                    </button>

                </div>

            </div>
        `;
    });
}

// SALVAR

function salvar(){

    const tarefa = {

        titulo:
            document.getElementById("titulo").value,

        descricao:
            document.getElementById("descricao").value,

        prioridade:
            document.getElementById("prioridade").value,

        status:
            document.getElementById("status").value
    };

    const metodo =
        editandoId == null ? "POST" : "PUT";

    const url =
        editandoId == null
            ? api
            : `${api}/${editandoId}`;

    fetch(url, {

        method: metodo,

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify(tarefa)

    }).then(() => {

        editandoId = null;

        limparFormulario();

        carregarTarefas();
    });
}

// EDITAR

function editar(id){

    fetch(`${api}/${id}`)
        .then(res => res.json())
        .then(tarefa => {

            document.getElementById("titulo").value =
                tarefa.titulo;

            document.getElementById("descricao").value =
                tarefa.descricao;

            document.getElementById("prioridade").value =
                tarefa.prioridade;

            document.getElementById("status").value =
                tarefa.status;

            editandoId = id;
        });
}

// DELETAR

function deletar(id){

    fetch(`${api}/${id}`,{
        method:"DELETE"
    })
    .then(() => carregarTarefas());
}

// LIMPAR

function limparFormulario(){

    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";

    document.getElementById("prioridade").value =
        "ALTA";

    document.getElementById("status").value =
        "PENDENTE";
}

function cancelarEdicao(){

    editandoId = null;

    limparFormulario();
}

// FILTROS

function buscarComFiltros(){

    const termo =
        document.getElementById("busca")
        .value
        .toLowerCase();

    const prioridade =
        document.getElementById("filtroPrioridade")
        .value;

    const status =
        document.getElementById("filtroStatus")
        .value;

    fetch(api)
        .then(res => res.json())
        .then(data => {

            const filtradas = data.filter(tarefa => {

                const matchTitulo =
                    tarefa.titulo
                    .toLowerCase()
                    .includes(termo);

                const matchPrioridade =
                    prioridade === "" ||
                    tarefa.prioridade === prioridade;

                const matchStatus =
                    status === "" ||
                    tarefa.status === status;

                return matchTitulo &&
                       matchPrioridade &&
                       matchStatus;
            });

            renderizarTarefas(filtradas);
        });
}

function limparFiltros(){

    document.getElementById("busca").value = "";

    document.getElementById("filtroPrioridade").value =
        "";

    document.getElementById("filtroStatus").value =
        "";

    carregarTarefas();
}

// DARK MODE

const botaoDark =
    document.getElementById("toggleDark");

if(localStorage.getItem("darkMode") === "true"){

    document.body.classList.add("dark");
}

botaoDark.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const ativo =
        document.body.classList.contains("dark");

    localStorage.setItem("darkMode", ativo);
});

// BUSCA AUTOMÁTICA

document.getElementById("busca")
.addEventListener("keyup", () => {

    buscarComFiltros();
});

// START

carregarTarefas();