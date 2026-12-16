export type ItemCardapio = {
    id: string;
    nome: string;
    categoria: "tradicionais" | "doces" | "lanches" | "bebidas";
    preco: number;
};

export const cardapio: ItemCardapio[] = [
    { id: "carne", nome: "Pastel de Carne", categoria: "tradicionais", preco: 12 },
    { id: "queijo", nome: "Pastel de Queijo", categoria: "tradicionais", preco: 12 },
    { id: "palmito", nome: "Pastel de Palmito", categoria: "tradicionais", preco: 15 },
    { id: "especial", nome: "Pastel Especial (5 ingredientes)", categoria: "tradicionais", preco: 18 },
    { id: "chocolate", nome: "Pastel de Chocolate", categoria: "doces", preco: 15 },
    { id: "x-burger", nome: "X-Burger", categoria: "lanches", preco: 15 },
    { id: "x-tudo", nome: "X-Tudo", categoria: "lanches", preco: 25 },
];