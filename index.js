const express = require("express");
const app = express();

app.get("/", function(req, res) {
    res.send("<h1>Pagina Inicial-Alterada</h1>");
});

app.get("/produtos", function(req, res) {
    res.send("<h1>Lista de Produtos</h1>");
});

app.get("/sobre", function(req, res) {
    res.send("<h1>Sobre o Projeto</h1>");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, function() {
    console.log("Servidor rodando na porta " + PORT);
});