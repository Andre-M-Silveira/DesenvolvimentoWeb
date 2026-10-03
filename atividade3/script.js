// 1
let itensCarrinho = 0;

function compraMsg() {
    itensCarrinho++;
    if(itensCarrinho === 1){
        const msg = document.createElement("li");
        msg.id="msg1";
        msg.textContent = `Produto adicionado ao carrinho!`;
        const msgLista = document.querySelector("#quadroEventos");
        msgLista.append(msg);
    }
    else{
        const msg = document.querySelector("#msg1");
        msg.textContent = `Produto adicionado ao carrinho! (${itensCarrinho})`;
    }
}

document.querySelectorAll(".btComprar").forEach(botao => {
    botao.addEventListener("click", compraMsg);
});


//2 barra de pesquisas, foi utilizado IA para escrever a construtor, criarElementoHTML()
class Produto {
    constructor(nome, preco, imagemSrc, descricaoAlt, linkDetalhes = "https://www.youtube.com/watch?v=GBIIQ0kP15E") {
        this.nome = nome;
        this.preco = Number(preco).toFixed(2);
        this.imagemSrc = imagemSrc || "shopping.webp";
        this.descricaoAlt = descricaoAlt || nome;
        this.linkDetalhes = linkDetalhes;
    }

    // Método que cria o elemento HTML completo do produto
    criarElementoHTML() {
        const divProduto = document.createElement("div");
        divProduto.classList.add("produto");

        divProduto.innerHTML = `
            <img class="imgProduto" src="${this.imagemSrc}" alt="${this.descricaoAlt}">
            <div class="infProdutos">
                <h3>${this.nome}</h3>
                <p class="price">R$ ${this.preco}</p>
                <a href="${this.linkDetalhes}" target="_blank">Detalhes</a>
                <button class="btComprar">Comprar</button>
            </div>
        `;

        // Ativa o evento do botão comprar no novo produto criado
        const btn = divProduto.querySelector(".btComprar");
        btn.addEventListener("click", compraMsg);

        return divProduto;
    }
}

//inserindo no grid
const containerGrid = document.querySelector("#gridProdutos");

function adicionarProdutoAoGrid(produtoInstancia) {
    const cardHTML = produtoInstancia.criarElementoHTML();
    containerGrid.appendChild(cardHTML);
}

//filtro
const formPesquisa = document.querySelector("#formPesquisa");
const campoBusca = document.querySelector("#campoBusca");

function filtrarProdutos(event) {
    event.preventDefault();
    
    // Seleciona todos os cards presentes no grid no momento
    const todosProdutos = containerGrid.querySelectorAll(".produto");

    todosProdutos.forEach(card => {
        const titulo = card.querySelector("h3").textContent.toLowerCase();

        // Se o título contiver o que foi digitado, exibe; senão, esconde
        if (titulo.includes(campoBusca.value.toLowerCase().trim())) {
            card.classList.remove("escondido");
        } else {
            card.classList.add("escondido");
        }
    });
}

botaoPesquisa = document.querySelector("#btBuscar");

botaoPesquisa.addEventListener("click", filtrarProdutos);

//3 feito de acordo com o slide
const formCadastro = document.querySelector("#formCadastro");
formCadastro.addEventListener("submit",
    function(event){
        event.preventDefault();
    }
)

//4 Interação visual com classlist
// foi utilizado para esconder os produtos que não correspondiam com a pesquisa