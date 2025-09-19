import express from 'express'
const app = express()

const usuario = []

app.use(express.json())
// Indentifica o contexto das transações como JSON 
app.get('/', (req, res)=>{
    res.send("Olá mundo")
})
//POSTMAN

app.post('/user', (req, res) => {
    const {nome, idade} = req.body
    if (nome && idade){
        usuario.push({nome, idade})
    } else {
        return res.send("Informações Inválidas")
    }
    console.log(usuario)
    return res.send("Informações recebidas")
})

app.listen(3333, () => {
    console.log("Servidor rodando na porta 3333")
})