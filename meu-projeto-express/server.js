const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const FILE_PATH = path.join(__dirname, 'products.json');

const readProductsFile = () => {
    try {
        const data = fs.readFileSync(FILE_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Erro ao ler o arquivo:", error);
        return [];
    }
};

// Exercício 1 e 3
app.get('/products', (req, res) => {
    const products = readProductsFile();
    const minPrice = req.query.min;

    if (minPrice !== undefined) {
        const parsedMin = parseFloat(minPrice);
        
        if (isNaN(parsedMin)) {
            return res.status(400).json({ error: "O parâmetro 'min' deve ser um número." });
        }

        const filtered = products.filter(p => p.price >= parsedMin);
        return res.json(filtered);
    }

    res.json(products);
});

// Exercício 2
app.get('/products/:id', (req, res) => {
    const products = readProductsFile();
    const productId = parseInt(req.params.id, 10);
    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({ error: "Produto não encontrado." });
    }

    res.json(product);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
