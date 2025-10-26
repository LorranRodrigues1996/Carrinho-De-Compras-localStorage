import mongoose from 'mongoose'


const produtoSchema = new mongoose.Schema({
    nome: {type: String, required: true},
    descricao: {type: String, required: true},
    valor: {type: String, required: true}
})

const Produto = mongoose.model("Produto", produtoSchema)
export default Produto