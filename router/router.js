const express = require("express")
const app = express()

const Postagem = require("../model/Postagem")

const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));



app.get("/", (req, res) =>{
    res.render("formulario")
})

app.post("/add", (req, res) =>{
    Postagem.create({
        titulo: req.body.titulo,
        conteudo: req.body.conteudo
    }).then(() => {
        res.send("Postagem criada com sucesso!")
    }).catch((erro) => {
        res.send("Houve um erro: " + erro)
    })
})

module.exports = app