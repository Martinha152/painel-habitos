// Configurações principais
const STORAGE_KEY = "painel_habitos_hidratacao_v1";
const API_URL = "/api/painel";
const CATEGORIAS_VALIDAS = ["Saúde", "Estudo", "Rotina", "Lazer"];

// Retorna a data local no formato YYYY-MM-DD
function obterDataISO(data = new Date()) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

// Estado inicial caso seja o primeiro acesso
const estadoPadrao = {
  dataReferencia: obterDataISO(),
  metaAguaMl: 2000,
  aguaConsumidaMl: 0,
  historicoAgua: [], // Guarda os acréscimos para permitir "Desfazer"
  filtroAtual: "todos",
  categoriaFiltro: "todas",
  habitos: [
    { id: crypto.randomUUID(), titulo: "Ler 15 páginas", categoria: "Estudo", concluido: false },
    { id: crypto.randomUUID(), titulo: "Alongar-se pela manhã", categoria: "Saúde", concluido: false }
  ]
};

let estado = carregarEstado();

// Referências dos elementos do DOM
const elDataAtual = document.getElementById("data-atual");
const elBtnExportarJson = document.getElementById("btn-exportar-json");
const elBtnImportarJson = document.getElementById("btn-importar-json");
const elInputArquivoJson = document.getElementById("input-arquivo-json");
const elBtnNovoDia = document.getElementById("btn-novo-dia");
const elProgressoGeralTexto = document.getElementById("progresso-geral-texto");
const elBarraProgressoGeral = document.getElementById("barra-progresso-geral");
const elAguaStatus = document.getElementById("agua-status");
const elBarraProgressoAgua = document.getElementById("barra-progresso-agua");
const elBtnDesfazerAgua = document.getElementById("btn-desfazer-agua");
const elFormMetaAgua = document.getElementById("form-meta-agua");
const elInputMetaAgua = document.getElementById("input-meta-agua");
const elFormHabito = document.getElementById("form-habito");
const elTituloFormHabito = document.getElementById("titulo-form-habito");
const elBtnCancelarEdicao = document.getElementById("btn-cancelar-edicao");
const elHabitoIdEditando = document.getElementById("habito-id-editando");
const elInputNomeHabito = document.getElementById("input-nome-habito");
const elSelectCategoriaHabito = document.getElementById("select-categoria-habito");
const elBtnSalvarHabito = document.getElementById("btn-salvar-habito");
const elFiltroCategoria = document.getElementById("filtro-categoria");
const elListaHabitos = document.getElementById("lista-habitos");
const elMensagemVazia = document.getElementById("mensagem-vazia");
const botoesAgua = document.querySelectorAll(".btn-agua");
const botoesFiltro = document.querySelectorAll(".filtro-btn");

// Normaliza um objeto salvo ou importado para evitar estados inválidos
function normalizarEstado(raw) {
  const base = structuredClone(estadoPadrao);
  if (!raw || typeof raw !== "object") return base;

  const metaAguaMl =
    Number.isFinite(Number(raw.metaAguaMl)) && Number(raw.metaAguaMl) >= 500
      ? Math.min(10000, Number(raw.metaAguaMl))
      : base.metaAguaMl;

  const aguaConsumidaMl =
    Number.isFinite(Number(raw.aguaConsumidaMl)) && Number(raw.aguaConsumidaMl) >= 0
      ? Number(raw.aguaConsumidaMl)
      : 0;

  const historicoAgua = Array.isArray(raw.historicoAgua)
    ? raw.historicoAgua.map(Number).filter((v) => Number.isFinite(v) && v > 0)
    : [];

  const filtroAtual = ["todos", "pendentes", "concluidos"].includes(raw.filtroAtual)
    ? raw.filtroAtual
    : "todos";

  const categoriaFiltro =
    raw.categoriaFiltro === "todas" || CATEGORIAS_VALIDAS.includes(raw.categoriaFiltro)
      ? raw.categoriaFiltro
      : "todas";

  const habitos = Array.isArray(raw.habitos)
    ? raw.habitos
        .filter((h) => h && typeof h.titulo === "string" && h.titulo.trim().length > 0)
        .map((h) => ({
          id: typeof h.id === "string" && h.id ? h.id : crypto.randomUUID(),
          titulo: h.titulo.trim().slice(0, 80),
          categoria: CATEGORIAS_VALIDAS.includes(h.categoria) ? h.categoria : "Rotina",
          concluido: Boolean(h.concluido)
        }))
    : base.habitos;

  return {
    dataReferencia: typeof raw.dataReferencia === "string" ? raw.dataReferencia : obterDataISO(),
    metaAguaMl,
    aguaConsumidaMl,
    historicoAgua,
    filtroAtual,
    categoriaFiltro,
    habitos
  };
}

// Carrega dados do localStorage com fallback seguro
function carregarEstado() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (!salvo) return structuredClone(estadoPadrao);
    return normalizarEstado(JSON.parse(salvo));
  } catch {
    return structuredClone(estadoPadrao);
  }
}

// Sincroniza o estado com o back-end Spring Boot (silencioso se estiver offline)
async function sincronizarComServidor() {
  try {
    await fetch(API_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(estado)
    });
  } catch {
    // Mantém funcionamento offline via localStorage
  }
}

// Busca o estado mais recente no back-end ao abrir a página
async function carregarEstadoServidor() {
  try {
    const resp = await fetch(API_URL);
    if (!resp.ok) return;
    const remoto = await resp.json();
    estado = normalizarEstado(remoto);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
    verificarViradaDeDia();
    renderizarTudo();
  } catch {
    // Usa o estado local caso o servidor não esteja disponível
  }
}

// Persiste no localStorage e envia para a API
function salvarEstado() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  sincronizarComServidor();
}

// Reseta progresso diário mantendo meta e hábitos cadastrados
function resetarProgressoDiario(novaData = obterDataISO()) {
  estado.dataReferencia = novaData;
  estado.aguaConsumidaMl = 0;
  estado.historicoAgua = [];
  estado.habitos = estado.habitos.map((item) => ({ ...item, concluido: false }));
  salvarEstado();
}

// Verifica se houve virada de dia desde o último acesso
function verificarViradaDeDia() {
  const hojeISO = obterDataISO();
  if (estado.dataReferencia !== hojeISO) {
    resetarProgressoDiario(hojeISO);
  }
}

// Exibe a data formatada no cabeçalho
function renderizarData() {
  const hoje = new Date();
  elDataAtual.textContent = hoje.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

// Atualiza barra e textos de hidratação
function renderizarHidratacao() {
  const percentualAgua = Math.min(
    100,
    Math.round((estado.aguaConsumidaMl / estado.metaAguaMl) * 100)
  );

  elAguaStatus.textContent = `${estado.aguaConsumidaMl} / ${estado.metaAguaMl} ml`;
  elBarraProgressoAgua.style.width = `${percentualAgua}%`;
  elInputMetaAgua.value = estado.metaAguaMl;
  elBtnDesfazerAgua.disabled = estado.historicoAgua.length === 0;
}

// Calcula e exibe o progresso geral (hábitos + hidratação)
function renderizarProgressoGeral() {
  const totalHabitos = estado.habitos.length;
  const concluidos = estado.habitos.filter((h) => h.concluido).length;
  const pctHabitos = totalHabitos > 0 ? concluidos / totalHabitos : 0;
  const pctAgua = Math.min(1, estado.aguaConsumidaMl / estado.metaAguaMl);

  const geral = Math.round(((pctHabitos + pctAgua) / 2) * 100);
  elProgressoGeralTexto.textContent = `${geral}%`;
  elBarraProgressoGeral.style.width = `${geral}%`;
}

// Renderiza a lista de hábitos conforme status e categoria selecionados
function renderizarHabitos() {
  elFiltroCategoria.value = estado.categoriaFiltro;

  botoesFiltro.forEach((btn) => {
    btn.classList.toggle("ativo", btn.dataset.filtro === estado.filtroAtual);
  });

  const filtrados = estado.habitos.filter((habito) => {
    const passaStatus =
      estado.filtroAtual === "pendentes"
        ? !habito.concluido
        : estado.filtroAtual === "concluidos"
          ? habito.concluido
          : true;

    const passaCategoria =
      estado.categoriaFiltro === "todas" || habito.categoria === estado.categoriaFiltro;

    return passaStatus && passaCategoria;
  });

  elListaHabitos.innerHTML = "";
  elMensagemVazia.classList.toggle("oculto", filtrados.length > 0);

  filtrados.forEach((habito) => {
    const li = document.createElement("li");
    li.className = `habito-item ${habito.concluido ? "concluido" : ""}`;

    const principal = document.createElement("div");
    principal.className = "habito-principal";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = habito.concluido;
    checkbox.setAttribute("aria-label", `Marcar ${habito.titulo}`);
    checkbox.addEventListener("change", () => alternarHabito(habito.id));

    const titulo = document.createElement("span");
    titulo.className = "habito-titulo";
    titulo.textContent = habito.titulo;

    const categoria = document.createElement("span");
    categoria.className = "habito-categoria";
    categoria.textContent = habito.categoria;

    principal.append(checkbox, titulo, categoria);

    const acoes = document.createElement("div");
    acoes.className = "habito-acoes";

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.className = "btn-acao";
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => iniciarEdicao(habito.id));

    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.className = "btn-acao excluir";
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", () => excluirHabito(habito.id));

    acoes.append(btnEditar, btnExcluir);
    li.append(principal, acoes);
    elListaHabitos.appendChild(li);
  });
}

// Renderiza toda a interface
function renderizarTudo() {
  renderizarData();
  renderizarHidratacao();
  renderizarHabitos();
  renderizarProgressoGeral();
}

// Exporta backup em JSON
elBtnExportarJson.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(estado, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `habitos-hidratacao-${estado.dataReferencia}.json`;
  link.click();
  URL.revokeObjectURL(url);
});

// Importa backup em JSON
elBtnImportarJson.addEventListener("click", () => {
  elInputArquivoJson.click();
});

elInputArquivoJson.addEventListener("change", async (event) => {
  const arquivo = event.target.files?.[0];
  if (!arquivo) return;

  try {
    const texto = await arquivo.text();
    const dados = JSON.parse(texto);
    estado = normalizarEstado(dados);
    salvarEstado();
    limparFormularioHabito();
    renderizarTudo();
    alert("Backup importado com sucesso.");
  } catch {
    alert("Arquivo JSON inválido ou corrompido.");
  } finally {
    elInputArquivoJson.value = "";
  }
});

// Eventos de hidratação
botoesAgua.forEach((btn) => {
  btn.addEventListener("click", () => {
    const ml = Number(btn.dataset.ml);
    estado.aguaConsumidaMl += ml;
    estado.historicoAgua.push(ml);
    salvarEstado();
    renderizarHidratacao();
    renderizarProgressoGeral();
  });
});

elBtnDesfazerAgua.addEventListener("click", () => {
  const ultimoMl = estado.historicoAgua.pop();
  if (typeof ultimoMl === "number") {
    estado.aguaConsumidaMl = Math.max(0, estado.aguaConsumidaMl - ultimoMl);
    salvarEstado();
    renderizarHidratacao();
    renderizarProgressoGeral();
  }
});

elFormMetaAgua.addEventListener("submit", (event) => {
  event.preventDefault();
  const novaMeta = Number(elInputMetaAgua.value);
  if (novaMeta >= 500) {
    estado.metaAguaMl = Math.min(10000, novaMeta);
    salvarEstado();
    renderizarHidratacao();
    renderizarProgressoGeral();
  }
});

// Cadastro e edição de hábitos
function limparFormularioHabito() {
  elHabitoIdEditando.value = "";
  elInputNomeHabito.value = "";
  elSelectCategoriaHabito.value = "Saúde";
  elTituloFormHabito.textContent = "Novo Hábito";
  elBtnSalvarHabito.textContent = "Adicionar Hábito";
  elBtnCancelarEdicao.classList.add("oculto");
}

function iniciarEdicao(id) {
  const habito = estado.habitos.find((item) => item.id === id);
  if (!habito) return;

  elHabitoIdEditando.value = habito.id;
  elInputNomeHabito.value = habito.titulo;
  elSelectCategoriaHabito.value = habito.categoria;
  elTituloFormHabito.textContent = "Editar Hábito";
  elBtnSalvarHabito.textContent = "Salvar Alterações";
  elBtnCancelarEdicao.classList.remove("oculto");
  elInputNomeHabito.focus();
}

elBtnCancelarEdicao.addEventListener("click", limparFormularioHabito);

elFormHabito.addEventListener("submit", (event) => {
  event.preventDefault();
  const titulo = elInputNomeHabito.value.trim();
  const categoria = elSelectCategoriaHabito.value;
  const idEditando = elHabitoIdEditando.value;

  if (!titulo) return;

  if (idEditando) {
    estado.habitos = estado.habitos.map((item) =>
      item.id === idEditando ? { ...item, titulo, categoria } : item
    );
  } else {
    estado.habitos.unshift({
      id: crypto.randomUUID(),
      titulo,
      categoria,
      concluido: false
    });
  }

  salvarEstado();
  limparFormularioHabito();
  renderizarHabitos();
  renderizarProgressoGeral();
});

function alternarHabito(id) {
  estado.habitos = estado.habitos.map((item) =>
    item.id === id ? { ...item, concluido: !item.concluido } : item
  );
  salvarEstado();
  renderizarHabitos();
  renderizarProgressoGeral();
}

function excluirHabito(id) {
  const habito = estado.habitos.find((item) => item.id === id);
  if (!habito) return;
  if (!confirm(`Excluir o hábito "${habito.titulo}"?`)) return;

  estado.habitos = estado.habitos.filter((item) => item.id !== id);
  if (elHabitoIdEditando.value === id) {
    limparFormularioHabito();
  }
  salvarEstado();
  renderizarHabitos();
  renderizarProgressoGeral();
}

// Filtros de status e categoria
botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    estado.filtroAtual = btn.dataset.filtro;
    salvarEstado();
    renderizarHabitos();
  });
});

elFiltroCategoria.addEventListener("change", () => {
  estado.categoriaFiltro = elFiltroCategoria.value;
  salvarEstado();
  renderizarHabitos();
});

// Reset diário mantendo os hábitos cadastrados
elBtnNovoDia.addEventListener("click", () => {
  if (!confirm("Iniciar um novo dia? Isso vai zerar a água e desmarcar os hábitos.")) return;
  resetarProgressoDiario(obterDataISO());
  renderizarTudo();
});

// Inicialização
verificarViradaDeDia();
renderizarTudo();
carregarEstadoServidor();
