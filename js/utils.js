export const obterElemento = (id) => document.getElementById(id);

export const limparFormulario = (formId) =>
  obterElemento(formId).reset();

export const criarElementoCliente = ({ nome, email, id }) => `
  <li class="item-cliente">
    <span>
      <strong>${nome}</strong> — ${email}
    </span>
    <button class="btn-excluir" data-id="${id}">Excluir</button>
  </li>
`;
