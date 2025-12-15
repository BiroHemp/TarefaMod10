import { Cliente, ClienteService } from "./classes.js";
import {
  obterElemento,
  limparFormulario,
  criarElementoCliente
} from "./utils.js";

const API_URL =
  "https://crudcrud.com/api/a795ab939e99484eadcccecb45584659/clientes";

const service = new ClienteService(API_URL);

// Renderização com programação funcional (map)
const renderizarClientes = (clientes) => {
  const lista = obterElemento("listaClientes");
  lista.innerHTML = clientes
    .map(criarElementoCliente)
    .join("");

  configurarBotoesExcluir();
};

// Buscar clientes
const carregarClientes = async () => {
  const clientes = await service.listar();
  renderizarClientes(clientes);
};

// Eventos
obterElemento("formCliente").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = obterElemento("nome").value.trim();
  const email = obterElemento("email").value.trim();

  if (!nome || !email) {
    alert("Preencha todos os campos.");
    return;
  }

  const cliente = new Cliente(nome, email);
  await service.cadastrar(cliente);

  limparFormulario("formCliente");
  carregarClientes();
});

// Delegação de eventos
const configurarBotoesExcluir = () => {
  document.querySelectorAll(".btn-excluir").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await service.excluir(btn.dataset.id);
      carregarClientes();
    });
  });
};

// Inicialização
carregarClientes();
