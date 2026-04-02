const API_PRODUTOS = "http://localhost:3000/produtos"
const API_CATEGORIAS = "http://localhost:3000/categorias"

const form = document.getElementById("formProduto")
const lista = document.getElementById("listaProdutos")
const botaoCancelar = document.getElementById("btnCancelar")
const btnSubmit = form.querySelector("button[type='submit']");


let IdProdutoEdicao = null

async function getAllProducts() {
    const response = await fetch(API_PRODUTOS)

    const data = await response.json()

    lista.innerHTML = ""

    data.forEach((p) => {
        const card = document.createElement("div")
        card.classList.add("card")

        card.innerHTML = `
        <h3>${p.nome}</h3>
        <p>${p.descricao || "Sem descrição"}</p>
        <p>${p.marca}</p>
        <p>${p.modelo}</p>
        <p>${p.quantidade_estoque}</p>
        <p>${p.preco}</p>
        <div class="actions">
            <button class="btn edit">Editar</button>
            <button class="btn delete">Deletar</button>
        </div>        
        `

        card.querySelector(".edit").addEventListener("click", () => {
            prepararEdicao(p)
        } )

        card.querySelector(".delete").addEventListener("click", () => {
            deletarProduto(p)
        })


        lista.appendChild(card)

    });
}

async function getAllCategorias() {
    const response = await fetch(API_CATEGORIAS)
    const categorias = await response.json()

    const select = document.getElementById("categoria")
    // select.innerHTML = `<option value="">Selecione uma categoria</option>` -- não precisas

    categorias.forEach((categoria) => {
        const option = document.createElement ("option");
        option.value = categoria.id;
        option.textContent = categoria.nome;

        select.appendChild(option)
    })
}

async function deletarProduto(produto) {
    IdProdutoEdicao = produto.id

    if(IdProdutoEdicao){
        try {
            if(confirm("Dejesa excluir esse produto mesmo?")){
                await fetch(`${API_PRODUTOS}/${IdProdutoEdicao}`, {
                    method: "DELETE"
                })
                alert("Produto Deletado!")
                getAllProducts()
                
            }

        } catch (error) {
            console.error(error)
        }
    }else{
        alert("Não foi possível achar o produto para deletar!")
    }

    
}

async function prepararEdicao(produto){
    IdProdutoEdicao = produto.id

    document.getElementById("nome").value = produto.nome
    document.getElementById("descricao").value = produto.descricao
    document.getElementById("preco").value = produto.preco
    document.getElementById("quantidade").value = produto.quantidade_estoque
    document.getElementById("marca").value = produto.marca
    document.getElementById("modelo").value = produto.modelo
    document.getElementById("garantia").value = produto.garantia_meses
    document.getElementById("categoria").value = produto.categoria_id


    const botao = document.getElementsByClassName("btn-primary")[0]
    botao.style.backgroundColor = "#f59e0b"
    botao.textContent = "Atualizar Produto"
    
}

form.addEventListener("submit", async (e) =>{
    e.preventDefault()

    try {
        const produto = {
            nome: document.getElementById("nome").value,
            descricao: document.getElementById("descricao").value,
            preco: Number(document.getElementById("preco").value),
            quantidade_estoque: Number(document.getElementById("quantidade").value),
            status: 1,
            destaque: 0,
            marca: document.getElementById("marca").value,
            modelo: document.getElementById("modelo").value,
            garantia_meses: Number(document.getElementById("garantia").value),
            categoria_id: Number(document.getElementById("categoria").value)
        }

        if(IdProdutoEdicao){
            try { 
                await fetch(`${API_PRODUTOS}/${IdProdutoEdicao}`, {
                    method: "PUT",
                    headers: {"Content-Type" : "application/json"},
                    body: JSON.stringify(produto)
                
                })
                
                alert("Produto Atualizado!")
                resetarFormulario()
                getAllProducts()
                
            } catch (error) {
                console.error(error)
            }
        }else{
            await fetch(API_PRODUTOS, {
                method: "POST",
                headers: {"Content-Type" : "application/json"},
                body: JSON.stringify(produto)
            })

            alert("Produto cadastrado!")
            resetarFormulario()
            getAllProducts()
            
        }
    }catch (error) {
        console.error(error)
    }
})

botaoCancelar.addEventListener("click", () => {
    form.reset()
    btnSubmit.style.backgroundColor = "#4f46e5"
    btnSubmit.textContent = "Salvar Produto"

})

function resetarFormulario(){
    IdProdutoEdicao = null;
    form.reset();
    btnSubmit.textContent = "Salvar Produto";
    btnSubmit.style.backgroundColor = "#4f46e5"
}

function inicializarFormulario(){
    getAllCategorias()
    getAllProducts()
}

inicializarFormulario()


// async function createProduct() {
// try {
//     const produto = {
//         nome: document.getElementById("nome").value,
//         descricao: document.getElementById("nome").value,
//         preco: Number(document.getElementById("preco").value),
//         quantidade_estoque: Number(document.getElementById("quantidade_estoque").value),
//         status: 1,
//         destaque: 0,
//         marca: document.getElementById("marca").value,
//         modelo: document.getElementById("modelo").value,
//         garantia_meses: Number(document.getElementById("garantia_meses").value),
//         categoria_id: Number(document.getElementById("categoria_id").value)
//     }

//     const response = await fetch(API_PRODUTOS, {
//         method: "POST",
//         headers: {"Content-Type" : "apllication/json"},
//         body: JSON.stringify(produto)
//     })

//     if(!response.ok){
//         throw new Error("Erro na requisição com o servidor");
//     }

//     alert("Produto cadastrado!")
//     getAllProducts()
// } catch (error) {
//     console.error(error)
// }
    

// }