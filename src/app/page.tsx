import { cardapio } from "@/lib/cardapio";

const formatar = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Home() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl bg-zinc-50 pb-24 md:pb-10">
      <header className="bg-red-950 px-5 py-6 text-white">
        <p className="text-sm text-amber-300">Pastelaria PDV</p>
        <h1 className="text-2xl font-bold">Novo pedido</h1>
      </header>

      <section className="grid gap-3 px-4 py-4 sm:grid-cols-2 lg:grid-cols-3">
        {cardapio.map((item) => (
          <article
            key={item.id}
            className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm"
          >
            <div>
              <h2 className="font-semibold text-zinc-900">{item.nome}</h2>
              <p className="text-sm capitalize text-zinc-500">{item.categoria}</p>
            </div>
            <strong className="text-red-900">{formatar(item.preco)}</strong>
          </article>
        ))}
      </section>

      <nav className="fixed inset-x-0 bottom-0 mx-auto flex max-w-md justify-around border-t bg-white py-4 text-sm font-semibold md:hidden">
        <span className="text-red-900">Pedido</span>
        <span className="text-zinc-500">Cozinha</span>
        <span className="text-zinc-500">Caixa</span>
      </nav>
    </main>
  );
}