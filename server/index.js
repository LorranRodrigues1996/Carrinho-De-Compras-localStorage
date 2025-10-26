import express from 'express';
import cors from 'cors';

import connectToDatabase from './db/db.js';

import routerProduto from './routes/produto.js'

connectToDatabase()
const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/addproduto", routerProduto)

app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`)
})