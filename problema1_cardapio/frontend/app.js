// variaveis globais
var cardapio = [];
var carrinho = [];

// quando a pagina carregar
window.onload = function() {
    carregarCardapio();
}

// buscar cardapio do servidor
function carregarCardapio() {
    fetch('/cardapio')
        .then(response => response.json())
        .then(data => {
            cardapio = data;
            mostrarCardapio(cardapio);
        })
        .catch(error => {
            alert('Erro ao carregar cardapio');
        });
}

// mostrar os itens na tela
function mostrarCardapio(itens) {
    var div = document.getElementById('cardapio');
    div.innerHTML = '';
    
    for(var i = 0; i < itens.length; i++) {
        var item = itens[i];
        
        var itemDiv = document.createElement('div');
        itemDiv.className = 'item';
        
        itemDiv.innerHTML = `
            <h3>${item.nome}</h3>
            <p>${item.categoria}</p>
            <p>${item.descricao}</p>
            <p class="preco">R$ ${item.preco.toFixed(2)}</p>
            <button onclick="adicionarCarrinho(${item.id})">Adicionar</button>
        `;
        
        div.appendChild(itemDiv);
    }
}

// buscar por nome
function buscar() {
    var texto = document.getElementById('busca').value.toLowerCase();
    var resultado = [];
    
    for(var i = 0; i < cardapio.length; i++) {
        if(cardapio[i].nome.toLowerCase().includes(texto)) {
            resultado.push(cardapio[i]);
        }
    }
    
    mostrarCardapio(resultado);
}

// filtrar por categoria
function filtrar() {
    var categoria = document.getElementById('categoria').value;
    var resultado = [];
    
    if(categoria == '') {
        mostrarCardapio(cardapio);
        return;
    }
    
    for(var i = 0; i < cardapio.length; i++) {
        if(cardapio[i].categoria == categoria) {
            resultado.push(cardapio[i]);
        }
    }
    
    mostrarCardapio(resultado);
}

// adicionar item no carrinho
function adicionarCarrinho(id) {
    var item = null;
    
    // achar o item
    for(var i = 0; i < cardapio.length; i++) {
        if(cardapio[i].id == id) {
            item = cardapio[i];
            break;
        }
    }
    
    // ver se ja tem no carrinho
    var jatem = false;
    for(var i = 0; i < carrinho.length; i++) {
        if(carrinho[i].id == id) {
            carrinho[i].quantidade++;
            jatem = true;
            break;
        }
    }
    
    if(!jatem) {
        item.quantidade = 1;
        carrinho.push(item);
    }
    
    mostrarCarrinho();
}

// mostrar carrinho
function mostrarCarrinho() {
    var div = document.getElementById('itens-carrinho');
    div.innerHTML = '';
    
    var total = 0;
    
    for(var i = 0; i < carrinho.length; i++) {
        var item = carrinho[i];
        var subtotal = item.preco * item.quantidade;
        total += subtotal;
        
        div.innerHTML += `
            <p>${item.nome} - Qtd: ${item.quantidade} - R$ ${subtotal.toFixed(2)}
            <button onclick="removerCarrinho(${item.id})">Remover</button></p>
        `;
    }
    
    document.getElementById('total').innerText = total.toFixed(2);
}

// remover do carrinho
function removerCarrinho(id) {
    for(var i = 0; i < carrinho.length; i++) {
        if(carrinho[i].id == id) {
            carrinho.splice(i, 1);
            break;
        }
    }
    mostrarCarrinho();
}

// finalizar pedido
function finalizar() {
    if(carrinho.length == 0) {
        alert('Carrinho vazio!');
        return;
    }
    
    document.getElementById('popup').style.display = 'block';
}

// fechar popup
function fecharPopup() {
    document.getElementById('popup').style.display = 'none';
}

// enviar pedido
function enviarPedido() {
    var nome = document.getElementById('nome').value;
    var obs = document.getElementById('obs').value;
    
    if(nome == '') {
        alert('Digite seu nome!');
        return;
    }
    
    var total = 0;
    for(var i = 0; i < carrinho.length; i++) {
        total += carrinho[i].preco * carrinho[i].quantidade;
    }
    
    var pedido = {
        nomeCliente: nome,
        observacoes: obs,
        itens: carrinho,
        total: total
    };
    
    fetch('/pedidos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(pedido)
    })
    .then(response => response.json())
    .then(data => {
        alert('Pedido enviado com sucesso!');
        carrinho = [];
        mostrarCarrinho();
        fecharPopup();
        document.getElementById('nome').value = '';
        document.getElementById('obs').value = '';
    })
    .catch(error => {
        alert('Erro ao enviar pedido');
    });
}