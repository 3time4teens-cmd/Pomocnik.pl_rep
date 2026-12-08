import { AlertCircle, Search, X } from 'lucide-react';
import { KATEGORIE, DZIELNICE } from '../sampleData';
import type { Filters } from '../types';

interface Props {
  filters: Filters;
  onChange: (next: Filters) => void;
  onReset: () => void;
  activeCount: number;
}

const inputBase =
  'w-full rounded-xl border-2 border-ink-200 bg-white px-4 py-3 text-[17px] text-ink-900 placeholder:text-ink-400 focus:border-emerald-500 focus:outline-none transition-colors min-h-[52px]';

export default function FiltrBar({ filters, onChange, onReset, activeCount }: Props) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });

  return (
    <section
      aria-label="Wyszukiwanie i filtry"
      className="rounded-2xl border border-ink-200/70 bg-white p-4 shadow-card sm:p-5"
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="relative lg:col-span-1">
          <label htmlFor="szukaj" className="mb-1 block text-[15px] font-bold text-ink-600">
            Czego szukasz?
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
            <input
              id="szukaj"
              type="search"
              className={`${inputBase} pl-12`}
              placeholder="np. pies, zakupy, paczka..."
              value={filters.search}
              onChange={(e) => set({ search: e.target.value })}
            />
            {filters.search && (
              <button
                type="button"
                aria-label="Wyczyść wyszukiwanie"
                onClick={() => set({ search: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-400 hover:bg-ink-50 hover:text-ink-600"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="filtr-kat" className="mb-1 block text-[15px] font-bold text-ink-600">
              Kategoria
            </label>
            <select
              id="filtr-kat"
              className={inputBase}
              value={filters.category}
              onChange={(e) => set({ category: e.target.value })}
            >
              <option value="">Wszystkie kategorie</option>
              {KATEGORIE.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filtr-dzl" className="mb-1 block text-[15px] font-bold text-ink-600">
              Dzielnica
            </label>
            <select
              id="filtr-dzl"
              className={inputBase}
              value={filters.district}
              onChange={(e) => set({ district: e.target.value })}
            >
              <option value="">Cała Warszawa</option>
              {DZIELNICE.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filtr-typ" className="mb-1 block text-[15px] font-bold text-ink-600">
              Rodzaj
            </label>
            <select
              id="filtr-typ"
              className={inputBase}
              value={filters.taskType}
              onChange={(e) => set({ taskType: e.target.value as Filters['taskType'] })}
            >
              <option value="wszystkie">Wszystkie</option>
              <option value="wolontariat">Tylko wolontariat</option>
              <option value="wynagrodzenie">Z wynagrodzeniem</option>
            </select>
          </div>
        </div>
      </div>

      {activeCount > 0 && (
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-ink-200/70 pt-3">
          <p className="flex items-center gap-2 text-[15px] text-ink-600">
            <AlertCircle className="h-5 w-5 text-emerald-600" />
            Aktywne filtry: {activeCount}
          </p>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-ink-200 px-4 py-2 text-[16px] font-bold text-ink-600 transition-colors hover:border-emerald-500 hover:text-emerald-700"
          >
            <X className="h-5 w-5" />
            Wyczyść filtry
          </button>
        </div>
      )}
    </section>
  );
}
