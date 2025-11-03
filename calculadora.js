// 1. Importar o Express e o 'path' do Node.js
const express = require('express');
const path = require('path'); // Módulo para lidar com caminhos de arquivos

// 2. Iniciar o Express
const app = express();
const port = 3000;

// 3. Rota principal para servir a página HTML da calculadora
app.get('/', (req, res) => {
    // Usamos path.join para criar um caminho seguro para o arquivo
    // __dirname é uma variável global do Node que aponta para o diretório atual do arquivo
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 4. Rota única para processar todos os cálculos
app.get('/calcular', (req, res) => {
    // Pega os dados enviados pelo formulário via req.query
    const { num1, num2, operacao } = req.query;

    // Converte os números para o formato float (decimal)
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    let resultado;

    // Validação de erro
    if (isNaN(n1) || isNaN(n2)) {
        return res.status(400).send('<h1>Erro: Por favor, forneça dois números válidos.</h1><a href="/">Voltar</a>');
    }

    // Lógica para decidir qual operação realizar
    switch (operacao) {
        case 'soma':
            resultado = n1 + n2;
            break;
        case 'subtracao':
            resultado = n1 - n2;
            break;
        case 'multiplicacao':
            resultado = n1 * n2;
            break;
        case 'divisao':
            if (n2 === 0) {
                return res.status(400).send('<h1>Erro: Divisão por zero não é permitida.</h1><a href="/">Voltar</a>');
            }
            resultado = n1 / n2;
            break;
        default:
            return res.status(400).send('<h1>Erro: Operação inválida.</h1><a href="/">Voltar</a>');
    }

    // Envia uma resposta HTML com o resultado
    res.send(`
        <style>
            body { font-family: Arial, sans-serif; background-color: #f4f4f4; display: flex; justify-content: center; align-items: center; height: 100vh; text-align: center; }
            .resultado { background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
            a { display: inline-block; margin-top: 20px; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px; }
        </style>
        <div class="resultado">
            <h1>O resultado da ${operacao} é:</h1>
            <h2>${resultado}</h2>
            <a href="/">Fazer outro cálculo</a>
        </div>
    `);
});

// 5. Iniciar o servidor
app.listen(port, () => {
    console.log(`Servidor da Calculadora rodando em http://localhost:${port}`);
});