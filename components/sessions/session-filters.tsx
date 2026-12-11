import { Search, X } from "lucide-react";
import Link from "next/link";
import type { SessionFilters as Filters } from "@/lib/validation/schemas";
import type { CategoryOption, CycleOption } from "@/types/options";
import { Button, Input, Select, buttonClass } from "@/components/ui/primitives";

/** Plain GET form: filters live in the URL (shareable, works without JS). */
export function SessionFilters({
  filters,
  cycles,
  categories,
}: {
  filters: Filters;
  cycles: CycleOption[];
  categories: CategoryOption[];
}) {
  const active = Object.entries(filters).some(([k, v]) => k !== "page" && k !== "sort" && v !== undefined);
  return (
    <form method="get" className="grid grid-cols-2 items-end gap-2 md:grid-cols-6" role="search" aria-label="Filtrar sessões">
      <div className="relative col-span-2 md:col-span-6">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-fg-3" aria-hidden />
        <label htmlFor="q" className="sr-only">
          Pesquisar
        </label>
        <Input id="q" name="q" defaultValue={filters.q} placeholder="Pesquisar observações, categoria, nº…" className="pl-8" />
      </div>
      <label className="sr-only" htmlFor="f-status">
        Status
      </label>
      <Select id="f-status" name="status" defaultValue={filters.status ?? ""} className="col-span-2 sm:col-span-1 md:col-span-2">
        <option value="">Todos os status</option>
        <option value="completed">Concluídas</option>
        <option value="pending">Pendentes</option>
      </Select>
      <label className="sr-only" htmlFor="f-category">
        Categoria
      </label>
      <Select id="f-category" name="category" defaultValue={filters.category ?? ""} className="col-span-2 sm:col-span-1 md:col-span-2">
        <option value="">Todas as categorias</option>
        <option value="none">Sem categoria</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
            {c.active ? "" : " (desativada)"}
          </option>
        ))}
      </Select>
      <label className="sr-only" htmlFor="f-cycle">
        Ciclo
      </label>
      <Select id="f-cycle" name="cycle" defaultValue={filters.cycle ?? ""} className="col-span-2 sm:col-span-1 md:col-span-2">
        <option value="">Todos os ciclos</option>
        {[...cycles].reverse().map((c) => (
          <option key={c.id} value={c.id}>
            Ciclo {c.cycleNumber}
          </option>
        ))}
      </Select>
      <div className="flex min-w-0 flex-col gap-1 md:col-span-2">
        <label className="text-xs text-fg-3 md:sr-only" htmlFor="f-from">
          De
        </label>
        <Input id="f-from" name="from" type="date" defaultValue={filters.from} title="Data inicial" />
      </div>
      <div className="flex min-w-0 flex-col gap-1 md:col-span-2">
        <label className="text-xs text-fg-3 md:sr-only" htmlFor="f-to">
          Até
        </label>
        <Input id="f-to" name="to" type="date" defaultValue={filters.to} title="Data final" />
      </div>
      <div className="col-span-2 flex gap-2">
        <label className="sr-only" htmlFor="f-sort">
          Ordenação
        </label>
        <Select id="f-sort" name="sort" defaultValue={filters.sort ?? "desc"} className="min-w-0 flex-1">
          <option value="desc">Mais recentes</option>
          <option value="asc">Mais antigas</option>
        </Select>
        <Button type="submit" variant="secondary">
          Filtrar
        </Button>
        {active ? (
          <Link href="/sessions" className={buttonClass("ghost")}>
            <X className="size-4" aria-hidden /> Limpar
          </Link>
        ) : null}
      </div>
    </form>
  );
}
