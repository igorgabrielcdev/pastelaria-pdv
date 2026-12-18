import { INGREDIENTES, LIMITE_INGREDIENTES } from "@/features/pedido/usePedido";
import { formatar } from "@/lib/formato";

type Props = {
    escolhidos: string[];
    precoEspecial: number;
    aoAlternarIngrediente: (nome: string) => void;
    aoConfirmar: () => void;
};

export function MontagemEspecial({ escolhidos, precoEspecial, aoAlternarIngrediente, aoConfirmar }: Props) {
    const completo = escolhidos.length === LIMITE_INGREDIENTES;

    return (
        <section className="mx-4 rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
                <h2 className="font-bold text-zinc-900">Monte o especial</h2>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
                    {escolhidos.length} de {LIMITE_INGREDIENTES} ingredientes
                </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
                {INGREDIENTES.map((nome) => {
                    const ativo = escolhidos.includes(nome);
                    const travado = !ativo && escolhidos.length >= LIMITE_INGREDIENTES;
                    return (
                        <button
                            key={nome}
                            onClick={() => aoAlternarIngrediente(nome)}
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
                onClick={aoConfirmar}
                disabled={!completo}
                className="mt-4 w-full rounded-xl bg-red-900 py-3 font-bold text-white disabled:bg-zinc-300"
            >
                Adicionar ao pedido · {formatar(precoEspecial)}
            </button>
        </section>
    );
}