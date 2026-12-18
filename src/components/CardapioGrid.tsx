import { cardapio, type ItemCardapio } from "@/lib/cardapio";
import { formatar } from "@/lib/formato";

type Props = {
    aoTocarItem: (item: ItemCardapio) => void;
};

export function CardapioGrid({ aoTocarItem }: Props) {
    return (
        <section className="grid gap-3 px-4 py-4 sm:grid-cols-2 lg:grid-cols-3">
            {cardapio.map((item) => (
                <button
                    key={item.id}
                    onClick={() => aoTocarItem(item)}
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
    );
}