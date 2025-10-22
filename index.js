const express = require("express")
const app = express()

const rotas = require("./router/router")
app.use(rotas)


const handlebars = require("express-handlebars")
app.engine("handlebars", handlebars.engine({ defaultLayout: "main" }))
app.set("view engine", "handlebars")



app.listen(8081,  () => {
    console.log("Servidor rodando na url http://localhost:8081")
})