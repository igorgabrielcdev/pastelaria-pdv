import { formatar } from "@/lib/formato";
import type { PedidoFinalizado } from "@/lib/tipos";

type Props = {
    pedido: PedidoFinalizado;
    aoFechar: () => void;
};

export function Comprovante({ pedido, aoFechar }: Props) {
    return (
        <section className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm">
            <div className="mx-auto max-w-xs font-mono text-sm text-zinc-900">
                <p className="text-center font-bold">PASTELARIA PDV</p>
                <p className="text-center">Pedido #{pedido.numero} · {pedido.hora}</p>
                <p className="my-2 border-t border-dashed border-zinc-400" />
                {pedido.linhas.map((linha) => (
                    <div key={linha.chave} className="flex justify-between gap-2 py-1">
                        <span>{linha.qtd}x {linha.nome}</span>
                        <span>{formatar(linha.preco * linha.qtd)}</span>
                    </div>
                ))}
                <p className="my-2 border-t border-dashed border-zinc-400" />
                <p className="flex justify-between font-bold">
                    <span>TOTAL</span>
                    <span>{formatar(pedido.total)}</span>
                </p>
                <p className="mt-2 text-center">Obrigado!</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={() => window.print()} className="rounded-xl bg-zinc-900 py-3 font-bold text-white">
                    Imprimir
                </button>
                <button onClick={aoFechar} className="rounded-xl bg-red-900 py-3 font-bold text-white">
                    Novo pedido
                </button>
            </div>
        </section>
    );
}