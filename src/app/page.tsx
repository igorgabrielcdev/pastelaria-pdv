"use client";

import { CaixaDia } from "@/components/CaixaDia";
import { CardapioGrid } from "@/components/CardapioGrid";
import { Carrinho } from "@/components/Carrinho";
import { Comprovante } from "@/components/Comprovante";
import { FilaCozinha } from "@/components/FilaCozinha";
import { MontagemEspecial } from "@/components/MontagemEspecial";
import { usePedido } from "@/features/pedido/usePedido";

export default function Home() {
  const pedido = usePedido();

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl bg-zinc-50 pb-24 md:pb-10">
      <header className="bg-red-950 px-5 py-6 text-white">
        <p className="text-sm text-amber-300">Pastelaria PDV</p>
        <h1 className="text-2xl font-bold">Novo pedido</h1>
      </header>

      <CardapioGrid aoTocarItem={pedido.tocarItem} />

      {pedido.montandoEspecial && (
        <MontagemEspecial
          escolhidos={pedido.ingredientesEscolhidos}
          precoEspecial={pedido.especial.preco}
          aoAlternarIngrediente={pedido.alternarIngrediente}
          aoConfirmar={pedido.confirmarEspecial}
        />
      )}

      <Carrinho
        linhas={pedido.carrinho}
        total={pedido.total}
        aoMudarQuantidade={pedido.mudarQuantidade}
        aoFinalizar={pedido.finalizarPedido}
      />

      {pedido.ultimoFinalizado && (
        <Comprovante pedido={pedido.ultimoFinalizado} aoFechar={pedido.fecharComprovante} />
      )}

      <FilaCozinha pedidos={pedido.pedidosDoDia} aoAvancarStatus={pedido.avancarStatus} />

      <CaixaDia
        quantidadePedidos={pedido.pedidosDoDia.length}
        totalDoCaixa={pedido.totalDoCaixa}
      />

      <nav className="fixed inset-x-0 bottom-0 mx-auto flex max-w-md justify-around border-t bg-white py-4 text-sm font-semibold md:hidden">
        <span className="text-red-900">Pedido</span>
        <span className="text-zinc-500">Cozinha</span>
        <span className="text-zinc-500">Caixa</span>
      </nav>
    </main>
  );
}