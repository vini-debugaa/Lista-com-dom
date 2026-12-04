const STORAGE_KEY = 'lista-com-dom-tarefas-v1';
const form = document.querySelector('#form-tarefa');
const entrada = document.querySelector('#entrada-tarefa');
const lista = document.querySelector('#lista-tarefas');
const contador = document.querySelector('#contador');
const vazio = document.querySelector('#estado-vazio');
const limpar = document.querySelector('#limpar-concluidas');
let tarefas = carregarTarefas();

function carregarTarefas() {
  try {
    const dados = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

function salvarTarefas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

function renderizar() {
  lista.replaceChildren();
  vazio.hidden = tarefas.length > 0;
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;
  contador.textContent = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`;

  tarefas.forEach((tarefa) => {
    const item = document.createElement('li');
    item.className = `item${tarefa.concluida ? ' concluida' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = tarefa.concluida;
    checkbox.setAttribute('aria-label', `Marcar como ${tarefa.concluida ? 'pendente' : 'concluída'}: ${tarefa.texto}`);
    checkbox.addEventListener('change', () => {
      tarefa.concluida = checkbox.checked;
      salvarTarefas();
      renderizar();
    });

    const texto = document.createElement('span');
    texto.className = 'texto-tarefa';
    texto.textContent = tarefa.texto;

    const remover = document.createElement('button');
    remover.className = 'remover';
    remover.type = 'button';
    remover.textContent = '×';
    remover.setAttribute('aria-label', `Remover tarefa: ${tarefa.texto}`);
    remover.addEventListener('click', () => {
      tarefas = tarefas.filter((itemAtual) => itemAtual.id !== tarefa.id);
      salvarTarefas();
      renderizar();
    });

    item.append(checkbox, texto, remover);
    lista.append(item);
  });
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = entrada.value.trim();
  if (!texto) return;
  tarefas.push({ id: crypto.randomUUID?.() ?? String(Date.now()), texto, concluida: false });
  salvarTarefas();
  renderizar();
  form.reset();
  entrada.focus();
});

limpar.addEventListener('click', () => {
  tarefas = tarefas.filter((tarefa) => !tarefa.concluida);
  salvarTarefas();
  renderizar();
});

renderizar();
