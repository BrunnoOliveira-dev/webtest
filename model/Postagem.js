const db = require("../config/db")
const Sequelize = require("sequelize")

const Postagem = db.define("postagens", {
    titulo: {
        type: Sequelize.STRING
    },
    conteudo: {
        type: Sequelize.TEXT
    }
})
module.exports = Postagem