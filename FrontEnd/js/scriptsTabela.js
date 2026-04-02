const API_PRODUTOS = "http://localhost:3000/produtos"
const API_CATEGORIAS = "http://localhost:3000/categorias"

async function getAllProducts() {
    const response = await fetch(API_PRODUTOS)

    const data = await response.json()

    const tabela = document.getElementById("tabelaProdutos")

    data.forEach(p => {
        const tr = document.createElement("tr")

        tr.innerHTML = `
        <td>${p.id}</td>
        <td>${p.nome}</td>
        <td>${p.descricao}</td>
        <td>${p.preco}</td>
        <td>${p.quantidade_estoque}</td>
        <td>${p.status}</td>
        <td>${p.marca}</td>
        <td>${p.modelo}</td>
        <td>${p.garantia_meses}</td>
        <td>${p.destaque}</td>
        <td>${p.categoria_id}</td>  
        `

        tabela.appendChild(tr)

    });
}

getAllProducts()