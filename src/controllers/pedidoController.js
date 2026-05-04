import axios from "axios";
import { Pedido } from "../models/Pedido.js";
import { ItensPedido } from "../models/ItensPedido.js";
import pedidoRepository from "../repositories/pedidoRepository.js";
import { statusPedido } from "../enum/statusPedido.js";

const pedidoController = {
    criar: async (req, res) => {
        try {
            let { clienteId, itens } = req.body;

            
            
            const itensPedido = itens.map(item =>
                ItensPedido.criar({
                    produtoId: item.produtoId,
                    quantidade: item.quantidade,
                    valorItem: item.valorItem
                })
            )
            
            const subTotalItens = ItensPedido.calcularSubTotal(itensPedido); // => Criar método para calcular
            const pedido = Pedido.criar({ clienteId, subTotalItens, status:statusPedido.ABERTO });
            
            const result = await pedidoRepository.criar(pedido, itensPedido);
            res.status(201).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
        }
    },
    atualizar: async (req, res) => {
        try {
            const id = Number(req.query.id);
            let { nome, cpf, numTelefone, cep, numCasa } = req.body;
            ;

            cpf = limparNumero(cpf);
            cep = limparNumero(cep);
            numTelefone = limparNumero(numTelefone);

            let resp = await viaCep(cep)

            const cliente = Cliente.editar({ nome, cpf });
            const endereco = Endereco.editar({
                cep,
                logradouro: resp.logradouro,
                bairro: resp.bairro,
                numero: numCasa,
                complemento: resp.complemento,
                cidade: resp.localidade,
                uf: resp.uf
            });
            const telefone = Telefone.editar({ numTelefone });
            const result = await clienteRepository.editar(id, cliente, endereco, telefone);
            res.status(201).json({ result });


        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            })
        }
    },
    deletar: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const result = await clienteRepository.deletar(id);
            res.status(200).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
        }
    },
    selecionar: async (req, res) => {
        try {
            const result = await pedidoRepository.selecionar();
            res.status(200).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
        }
    }
}

export default pedidoController;