import type { PedidoFinalizado, StatusPedido } from "@/lib/tipos";

const ROTULO: Record<StatusPedido, string> = {
    novo: "Novo",
    preparando: "Preparando",
    pronto: "Pronto",
};

const COR: Record<StatusPedido, string> = {
    novo: "bg-red-100 text-red-900",
    preparando: "bg-amber-100 text-amber-900",
    pronto: "bg-green-100 text-green-900",
};

type Props = {
    pedidos: PedidoFinalizado[];
    aoAvancarStatus: (numero: number) => void;
};

export function FilaCozinha({ pedidos, aoAvancarStatus }: Props) {
    if (pedidos.length === 0) return null;

    return (
        <section className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="font-bold text-zinc-900">Cozinha</h2>
            <ul className="mt-2 space-y-3">
                {pedidos.map((pedido) => (
                    <li key={pedido.numero} className="rounded-xl bg-zinc-50 p-3">
                        <div className="flex items-center justify-between">
                            <strong className="text-zinc-900">Pedido #{pedido.numero} · {pedido.hora}</strong>
                            <span className={`rounded-full px-3 py-1 text-xs font-bold ${COR[pedido.status]}`}>
                                {ROTULO[pedido.status]}
                            </span>
                        </div>
                        <ul className="mt-1 text-sm text-zinc-600">
                            {pedido.linhas.map((linha) => (
                                <li key={linha.chave}>{linha.qtd}x {linha.nome}</li>
                            ))}
                        </ul>
                        {pedido.status !== "pronto" && (
                            <button
                                onClick={() => aoAvancarStatus(pedido.numero)}
                                className="mt-2 w-full rounded-lg bg-red-900 py-2 text-sm font-bold text-white"
                            >
                                {pedido.status === "novo" ? "Começar a preparar" : "Marcar como pronto"}
                            </button>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}