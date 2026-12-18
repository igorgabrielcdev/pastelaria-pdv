import { formatar } from "@/lib/formato";
import type { LinhaCarrinho } from "@/lib/tipos";

type Props = {
    linhas: LinhaCarrinho[];
    total: number;
    aoMudarQuantidade: (chave: string, delta: number) => void;
    aoFinalizar: () => void;
};

export function Carrinho({ linhas, total, aoMudarQuantidade, aoFinalizar }: Props) {
    if (linhas.length === 0) return null;

    return (
        <section className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="font-bold text-zinc-900">Pedido</h2>
            <ul className="mt-2 divide-y">
                {linhas.map((linha) => (
                    <li key={linha.chave} className="flex items-center justify-between py-2">
                        <div>
                            <p className="text-sm font-medium text-zinc-900">{linha.nome}</p>
                            <p className="text-sm text-zinc-500">{formatar(linha.preco * linha.qtd)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button onClick={() => aoMudarQuantidade(linha.chave, -1)} className="h-8 w-8 rounded-full bg-zinc-100 font-bold">−</button>
                            <span className="w-5 text-center font-bold">{linha.qtd}</span>
                            <button onClick={() => aoMudarQuantidade(linha.chave, 1)} className="h-8 w-8 rounded-full bg-zinc-100 font-bold">+</button>
                        </div>
                    </li>
                ))}
            </ul>
            <p className="mt-3 text-right text-lg font-bold text-red-900">Total {formatar(total)}</p>
            <button onClick={aoFinalizar} className="mt-3 w-full rounded-xl bg-green-700 py-3 font-bold text-white">
                Finalizar pedido
            </button>
        </section>
    );
}