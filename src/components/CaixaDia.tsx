import { formatar } from "@/lib/formato";

type Props = {
    quantidadePedidos: number;
    totalDoCaixa: number;
};

export function CaixaDia({ quantidadePedidos, totalDoCaixa }: Props) {
    if (quantidadePedidos === 0) return null;

    return (
        <section className="mx-4 mt-4 rounded-2xl bg-red-950 p-4 text-white shadow-sm">
            <h2 className="font-bold">Caixa do dia</h2>
            <p className="mt-1 text-sm text-amber-300">
                {quantidadePedidos} {quantidadePedidos === 1 ? "pedido" : "pedidos"} finalizados
            </p>
            <p className="mt-2 text-2xl font-bold">{formatar(totalDoCaixa)}</p>
        </section>
    );
}