"use client";

import { cardapio, type ItemCardapio } from "@/lib/cardapio";
import { useState } from "react";

const INGREDIENTES = [
  "Carne", "Frango", "Queijo", "Presunto", "Calabresa", "Bacon",
  "Ovo", "Palmito", "Catupiry", "Tomate", "Cebola", "Azeitona",
];
const LIMITE = 5;

type LinhaCarrinho = { chave: string; nome: string; preco: number; qtd: number };

const formatar = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Home() {
  const [carrinho, setCarrinho] = useState<LinhaCarrinho[]>([]);
  const [montando, setMontando] = useState(false);
  const [escolhidos, setEscolhidos] = useState<string[]>([]);

  const especial = cardapio.find((item) => item.id === "especial")!;

  function adicionar(nome: string, preco: number) {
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
      setEscolhidos([]);
      setMontando(true);
      return;
    }
    adicionar(item.nome, item.preco);
  }

  function alternarIngrediente(nome: string) {
    setEscolhidos((atual) => {
      if (atual.includes(nome)) return atual.filter((i) => i !== nome);
      if (atual.length >= LIMITE) return atual;
      return [...atual, nome];
    });
  }

  function confirmarEspecial() {
    adicionar(`Especial (${escolhidos.join(", ")})`, especial.preco);
    setMontando(false);
  }

  function mudarQtd(chave: string, delta: number) {
    setCarrinho((atual) =>
      atual
        .map((linha) => (linha.chave === chave ? { ...linha, qtd: linha.qtd + delta } : linha))
        .filter((linha) => linha.qtd > 0)
    );
  }

  const total = carrinho.reduce((soma, linha) => soma + linha.preco * linha.qtd, 0);

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl bg-zinc-50 pb-24 md:pb-10">
      <header className="bg-red-950 px-5 py-6 text-white">
        <p className="text-sm text-amber-300">Pastelaria PDV</p>
        <h1 className="text-2xl font-bold">Novo pedido</h1>
      </header>

      <section className="grid gap-3 px-4 py-4 sm:grid-cols-2 lg:grid-cols-3">
        {cardapio.map((item) => (
          <button
            key={item.id}
            onClick={() => tocarItem(item)}
            className="flex items-center justify-between rounded-2xl bg-white p-4 text-left shadow-sm active:scale-[0.98]"
          >
            <div>
              <h2 className="font-semibold text-zinc-900">{item.nome}</h2>
              <p className="text-sm capitalize text-zinc-500">{item.categoria}</p>
            </div>
            <strong className="text-red-900">{formatar(item.preco)}</strong>
          </button>
        ))}
      </section>

      {montando && (
        <section className="mx-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-zinc-900">Monte o especial</h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
              {escolhidos.length} de {LIMITE} ingredientes
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {INGREDIENTES.map((nome) => {
              const ativo = escolhidos.includes(nome);
              const travado = !ativo && escolhidos.length >= LIMITE;
              return (
                <button
                  key={nome}
                  onClick={() => alternarIngrediente(nome)}
                  disabled={travado}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${ativo
                    ? "bg-red-900 text-white"
                    : travado
                      ? "bg-zinc-100 text-zinc-400"
                      : "bg-zinc-100 text-zinc-800"
                    }`}
                >
                  {nome}
                </button>
              );
            })}
          </div>
          <button
            onClick={confirmarEspecial}
            disabled={escolhidos.length !== LIMITE}
            className="mt-4 w-full rounded-xl bg-red-900 py-3 font-bold text-white disabled:bg-zinc-300"
          >
            Adicionar ao pedido · {formatar(especial.preco)}
          </button>
        </section>
      )}

      {carrinho.length > 0 && (
        <section className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="font-bold text-zinc-900">Pedido</h2>
          <ul className="mt-2 divide-y">
            {carrinho.map((linha) => (
              <li key={linha.chave} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-zinc-900">{linha.nome}</p>
                  <p className="text-sm text-zinc-500">{formatar(linha.preco * linha.qtd)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => mudarQtd(linha.chave, -1)} className="h-8 w-8 rounded-full bg-zinc-100 font-bold">−</button>
                  <span className="w-5 text-center font-bold">{linha.qtd}</span>
                  <button onClick={() => mudarQtd(linha.chave, 1)} className="h-8 w-8 rounded-full bg-zinc-100 font-bold">+</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-right text-lg font-bold text-red-900">
            Total {formatar(total)}
          </p>
        </section>
      )}

      <nav className="fixed inset-x-0 bottom-0 mx-auto flex max-w-md justify-around border-t bg-white py-4 text-sm font-semibold md:hidden">
        <span className="text-red-900">Pedido</span>
        <span className="text-zinc-500">Cozinha</span>
        <span className="text-zinc-500">Caixa</span>
      </nav>
    </main>
  );
}