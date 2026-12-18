"use client";

import { cardapio, type ItemCardapio } from "@/lib/cardapio";
import type { LinhaCarrinho, PedidoFinalizado } from "@/lib/tipos";
import { useState } from "react";

export const INGREDIENTES = [
    "Carne", "Frango", "Queijo", "Presunto", "Calabresa", "Bacon",
    "Ovo", "Palmito", "Catupiry", "Tomate", "Cebola", "Azeitona",
];
export const LIMITE_INGREDIENTES = 5;

export function usePedido() {
    const [carrinho, setCarrinho] = useState<LinhaCarrinho[]>([]);
    const [montandoEspecial, setMontandoEspecial] = useState(false);
    const [ingredientesEscolhidos, setIngredientesEscolhidos] = useState<string[]>([]);
    const [pedidoFinalizado, setPedidoFinalizado] = useState<PedidoFinalizado | null>(null);
    const [proximoNumero, setProximoNumero] = useState(1);

    const especial = cardapio.find((item) => item.id === "especial")!;
    const total = carrinho.reduce((soma, linha) => soma + linha.preco * linha.qtd, 0);

    function adicionarAoCarrinho(nome: string, preco: number) {
        setCarrinho((atual) => {
            const existe = atual.find((linha) => linha.nome === nome);
            if (existe) {
                return atual.map((linha) =>
                    linha.nome === nome ? { ...linha, qtd: linha.qtd + 1 } : linha
                );
            }
            return [...atual, { chave: nome, nome, preco, qtd: 1 }];
        });
    }

    function tocarItem(item: ItemCardapio) {
        if (item.id === "especial") {
            setIngredientesEscolhidos([]);
            setMontandoEspecial(true);
            return;
        }
        adicionarAoCarrinho(item.nome, item.preco);
    }

    function alternarIngrediente(nome: string) {
        setIngredientesEscolhidos((atual) => {
            if (atual.includes(nome)) return atual.filter((i) => i !== nome);
            if (atual.length >= LIMITE_INGREDIENTES) return atual;
            return [...atual, nome];
        });
    }

    function confirmarEspecial() {
        adicionarAoCarrinho(`Especial (${ingredientesEscolhidos.join(", ")})`, especial.preco);
        setMontandoEspecial(false);
    }

    function mudarQuantidade(chave: string, delta: number) {
        setCarrinho((atual) =>
            atual
                .map((linha) => (linha.chave === chave ? { ...linha, qtd: linha.qtd + delta } : linha))
                .filter((linha) => linha.qtd > 0)
        );
    }

    function finalizarPedido() {
        setPedidoFinalizado({
            numero: proximoNumero,
            hora: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
            linhas: carrinho,
            total,
        });
        setProximoNumero((n) => n + 1);
        setCarrinho([]);
        setMontandoEspecial(false);
    }

    function fecharComprovante() {
        setPedidoFinalizado(null);
    }

    return {
        carrinho,
        total,
        montandoEspecial,
        ingredientesEscolhidos,
        especial,
        pedidoFinalizado,
        tocarItem,
        alternarIngrediente,
        confirmarEspecial,
        mudarQuantidade,
        finalizarPedido,
        fecharComprovante,
    };
}