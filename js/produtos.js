const produtos = [
  { id: 1, nome: "Mortis boneco 3D colorido", preco: 60, imagem: "../img/mortis.webp" },
  { id: 2, nome: "MM (Mortis Massinha)", preco: 3, imagem: "../img/bisco.jpg" },
  { id: 3, nome: "Chaveiro para ROUBAREM suas chaves", preco: 15, imagem: "../img/chave.jpg" },
  { id: 4, nome: "Lego Criatura da Noite", preco: 19, imagem: "../img/lego.jpg" },
  { id: 5, nome: "Lego Bruxinho Morcego", preco: 10, imagem: "../img/legom.jpg" },
  { id: 6, nome: "Mortis Malandro Lego 199 pcs", preco: 199, imagem: "../img/mala.png" },
  { id: 7, nome: "Moletom Mortis Malandro estiloso tam G", preco: 70, imagem: "../img/moleto.jpg" },
  { id: 8, nome: "Morte Escura Elegância", preco: 5, imagem: "../img/morte.webp" },
  { id: 9, nome: "Action Figure Criatura Noturna", preco: 30, imagem: "../img/morti.webp" },
  { id: 10, nome: "Mortito mini Morti", preco: 199, imagem: "../img/mortinho.jpeg" },
  { id: 11, nome: "Mortis imaginário", preco: 2, imagem: "../img/imgg.png" },
  { id: 12, nome: "Pelucia Criatura da Noite", preco: 59, imagem: "../img/pelo.jpg" },
];

function renderizarProdutos() {
  const container = document.getElementById("lista-produtos");
  produtos.forEach(produto => {
    const col = document.createElement("div");
    col.className = "col-md-3 mb-2 ";
    col.innerHTML = `
      <div class="card mb-4">
        <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
        <div class="card-body">
          <h5 class="card-title">${produto.nome}</h5>
          <p class="card-text">R$ ${produto.preco}</p>
          <button class="btn btn-add" onclick="adicionarCarrinho(${produto.id})">
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

function adicionarCarrinho(id) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  carrinho.push(produtos.find(p => p.id === id));
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  alert("IM A CREATURE OF THE NIGHT!");
}

renderizarProdutos();
