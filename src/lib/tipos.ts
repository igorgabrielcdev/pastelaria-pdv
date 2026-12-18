export type LinhaCarrinho = {
    chave: string;
    nome: string;
    preco: number;
    qtd: number;
};

export type PedidoFinalizado = {
    numero: number;
    hora: string;
    linhas: LinhaCarrinho[];
    total: number;
};