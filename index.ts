import express from "express"
import cors from "cors"
import { prisma } from "./lib/prisma.js"

const app = express()

app.use(cors())
app.use(express.json())

/* =========================
   CRIAR COMPRA
========================= */

app.post("/compradores", async (req, res) => {

  try {

    const { comprador, carro, cor, pagamento, valor } = req.body

    if (!comprador || !carro || !cor || !pagamento || !valor) {
      return res.status(400).json({
        erro: "Todos os campos são obrigatórios"
      })
    }

    const novoComprador = await prisma.compradores.create({
      data: {
        comprador,
        carro,
        cor,
        pagamento,
        valor: Number(valor)
      }
    })

    res.status(201).json(novoComprador)

  } catch (error) {

    console.error("Erro ao criar compra:", error)

    res.status(500).json({
      erro: "Erro ao criar compra"
    })

  }

})

/* =========================
   LISTAR TODAS AS COMPRAS
========================= */

app.get("/compradores", async (req, res) => {

  try {

    const compradores = await prisma.compradores.findMany({
      orderBy: {
        id: "desc"
      }
    })

    res.json(compradores)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      erro: "Erro ao buscar compras"
    })

  }

})

/* =========================
   BUSCAR POR NOME
========================= */

app.get("/compradores/:nome", async (req, res) => {

  try {

    const { nome } = req.params

    const compras = await prisma.compradores.findMany({
      where: {
        comprador: nome
      }
    })

    res.json(compras)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      erro: "Erro ao buscar compras"
    })

  }

})

/* =========================
   ATUALIZAR
========================= */

app.put("/compradores/:id", async (req, res) => {

  try {

    const { id } = req.params
    const { carro, cor, pagamento, valor } = req.body

    const atualizar = await prisma.compradores.update({
      where: {
        id: Number(id)
      },
      data: {
        carro,
        cor,
        pagamento,
        valor: Number(valor)
      }
    })

    res.json(atualizar)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      erro: "Erro ao atualizar compra"
    })

  }

})

/* =========================
   DELETAR
========================= */

app.delete("/compradores/:id", async (req, res) => {

  try {

    const { id } = req.params

    await prisma.compradores.delete({
      where: {
        id: Number(id)
      }
    })

    res.json({
      mensagem: "Compra deletada"
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      erro: "Erro ao deletar compra"
    })

  }

})

/* ========================= */

app.listen(3000, () => {
  console.log("🚀 Servidor rodando na porta 3000")
})