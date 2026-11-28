import connection from "./connection.js";

export async function CriarConta(usuario) {

    const command = `
    insert into usuarios (nome, email, senha_hash)
    values (?, ?, ?)
    `

    let resposta = await connection.query(command, [
        usuario.nome,
        usuario.email,
        usuario.senha
    ]);
    let info = resposta[0];
    return info.affectedRows;
}

export async function BuscarEmail(email) {

    const command = `
    select * from usuarios
    where email = ?
    `

    let [resposta] = await connection.query(command, [email]);
    return resposta[0];

}

export async function Resumo(usuarioId) {
    const command = `
        select
            usuarios.nome,
            usuarios.saldo,
            sum(case when movimentacoes.tipo = 'Entrada' then movimentacoes.valor else 0 end) as total_entradas,
            sum(case when movimentacoes.tipo = 'Saida' then movimentacoes.valor else 0 end) as total_saidas
        from usuarios
        left join movimentacoes
            on usuarios.id = movimentacoes.usuario_id
        where usuarios.id = ?
        group by usuarios.id, usuarios.nome, usuarios.saldo;
    `;

    
    const [linhas] = await connection.query(command, [usuarioId]);
    return linhas;
}