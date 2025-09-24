const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000;

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

// rota para pegar cardapio
app.get('/cardapio', (req, res) => {
    try {
        const data = fs.readFileSync('./cardapio.json', 'utf8');
        const cardapio = JSON.parse(data);
        res.json(cardapio);
    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
});

// rota para salvar pedidos
app.post('/pedidos', (req, res) => {
    try {
        const pedido = req.body;
        
        if (!pedido.nomeCliente || !pedido.itens) {
            return res.status(400).json({ error: 'Dados incompletos' });
        }

        // adicionar id e data
        pedido.id = Date.now();
        pedido.dataHora = new Date().toISOString();

        // ler pedidos existentes
        let pedidos = [];
        try {
            const data = fs.readFileSync('./pedidos.json', 'utf8');
            if (data) {
                pedidos = JSON.parse(data);
            }
        } catch (err) {
            // arquivo nao existe ainda
        }

        // adicionar novo pedido
        pedidos.push(pedido);

        // salvar
        fs.writeFileSync('./pedidos.json', JSON.stringify(pedidos, null, 2));

        res.json({ message: 'Pedido salvo!', id: pedido.id });

    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
});

// iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
});