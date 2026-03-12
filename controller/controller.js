const express = require ("express")
const app = express.Router()
app.use(express.json())

//rotas
app.get("/usuario", () => {})
app.get("/usuario/:id", () => {})

app.post("/usuario", () => {})

app.put("/usuario", () => {})

app.delete("/usuario", () => {})

module.exports = app