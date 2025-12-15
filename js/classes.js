export class Cliente {
  constructor(nome, email, id = null) {
    this.nome = nome;
    this.email = email;
    this.id = id;
  }
}

export class ClienteService {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  async listar() {
    const response = await fetch(this.apiUrl);
    const dados = await response.json();
    return dados.map(
      ({ nome, email, _id }) => new Cliente(nome, email, _id)
    );
  }

  async cadastrar(cliente) {
    await fetch(this.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente)
    });
  }

  async excluir(id) {
    await fetch(`${this.apiUrl}/${id}`, { method: "DELETE" });
  }
}
