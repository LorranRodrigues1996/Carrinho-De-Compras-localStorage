import Produto from "../models/Produto.js";

const addProduto = async (req, res) => { 
    const { nome, descricao, valor } = req.body;

    try {
        const prodSave = new Produto({
            nome: nome,
            descricao: descricao,
            valor: valor
        })

        await prodSave.save()

        return res.status(201).json({success: true, message: "Usuário cadastrado com sucesso!"})   
    } catch (error) {
        console.log("Erro ao salvar usuário no banco de dados ", error)
        return res.status(500).json({success: false, message: "Erro ao salvar usuário no banco de dados ", error}) 
    }
}

const listProduto = async (req, res) => {
  console.log("Acessou a função listProduto()")
  try {
    const produtos = await Produto.find()

    res.status(200).json({ success: true, produtos });
    console.log(produtos)
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erro ao buscar produtos', error: err });
    console.log(err)
  }
}

const getProduto = async (req, res) => {
  try {
    const produto = await Produto.findById(req.params.id)
    if (!produto) {
      return res.status(404).json({ success: false, message: 'Produto não encontrado' });
    }
    res.json({ success: true, produto });
  } catch (error) {
    console.log("Erro ao recuperar dados do produto -------------------> getProduto()",error)
    res.status(500).json({ success: false, error: 'Erro ao buscar produto', detalhes: error.message });
  }
};

export { addProduto, listProduto, getProduto }