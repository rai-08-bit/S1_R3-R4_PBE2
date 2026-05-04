import { connection } from '../configs/Database.js';

const pedidoRepository = {
    criar: async (pedido, itemPed) => {

        const conn = await connection.getConnection();
        try {
            conn.beginTransaction();

            const sqlPedido = 'INSERT INTO pedidos(ClienteId, subTotal, status) VALUES (?,?,?);';
            const valuesPedido = [pedido.clienteId, pedido.subTotal, pedido.status];
            const [rowsPedido] = await conn.execute(sqlPedido, valuesPedido);
            
            // INSERT item_pedidos
            itemPed.forEach(async element => {
                const sqlItemPed = 'INSERT INTO itens_pedidos(PedidoId, ProdutoId, Quantidade, ValorItem) VALUES (?,?,?,?);';
                const valuesItemPed = [rowsPedido.insertId, element.produtoId, element.quantidade, element.valorItem];
               await conn.execute(sqlItemPed, valuesItemPed);
            });
            

            conn.commit();
            return { rowsPedido};

        } catch (error) {

            conn.rollback();
            throw new Error(error);
        }
        finally {
            conn.release()
        }
    },
    editar: async (id, cliente, endereco, telefone) => {
        const conn = await connection.getConnection();
        try {
            conn.beginTransaction();
            
            const sqlCliente = 'UPDATE clientes SET Nome=?, Cpf=? WHERE Id=?';
            const valuesCliente = [cliente.nome, cliente.cpf, id];
            const [rowsCliente] = await conn.execute(sqlCliente, valuesCliente);

            const sqlTel = 'UPDATE telefones SET Numero=? WHERE Id=?';
            const valuesTel = [telefone.numero, id];
            const [rowsTel] = await conn.execute(sqlTel, valuesTel);

            
            const sqlEndereco = 'UPDATE enderecos SET Logradouro=?, Bairro=?, Numero=?, Complemento=?, Cidade=?, Uf=?, Cep=? WHERE Id=?';
            const valuesEndereco = [ endereco.logradouro, endereco.bairro, endereco.numero, endereco.complemento, endereco.cidade, endereco.uf, endereco.cep, id];
            const [rowsEndereco] = await conn.execute(sqlEndereco, valuesEndereco);

            conn.commit();
            return { rowsCliente, rowsTel, rowsEndereco };

        } catch (error) {

            conn.rollback();
            throw new Error(error);
        }
        finally {
            conn.release()
        }
    },
    selecionar: async () => {
        const conn = await connection.getConnection();
        try {
            conn.beginTransaction();

           const sqlCliente = 'SELECT * FROM clientes;';
            const [rowsCliente] = await conn.execute(sqlCliente);

            const sqlTel = 'SELECT * FROM telefones;';
            const [rowsTel] = await conn.execute(sqlTel);

            const sqlEndereco = 'SELECT * FROM enderecos;';
            const [rowsEndereco] = await conn.execute(sqlEndereco);

            conn.commit();
            return { rowsCliente, rowsTel, rowsEndereco };

        } catch (error) {

            conn.rollback();
            throw new Error(error);
        }
        finally {
            conn.release()
        }
    },
    deletar: async (id) => {

        const conn = await connection.getConnection();
        try {
            conn.beginTransaction();

            const sqlTel = 'DELETE FROM telefones WHERE ClienteId=?;';
            const valuesTel = [id];
            const [rowsTel] = await conn.execute(sqlTel, valuesTel);
            
            
            const sqlEndereco = 'DELETE FROM enderecos WHERE ClienteId=?;';
            const valuesEndereco = [id];
            const [rowsEndereco] = await conn.execute(sqlEndereco, valuesEndereco);

            const sqlCliente = 'DELETE FROM clientes WHERE Id=?;';
            const valuesCliente = [id];
            const [rowsCliente] = await conn.execute(sqlCliente, valuesCliente);

            conn.commit();
            return { rowsCliente, rowsTel, rowsEndereco };

        } catch (error) {

            conn.rollback();
            throw new Error(error);
        }
        finally {
            conn.release()
        }
        
    }
}

export default pedidoRepository;