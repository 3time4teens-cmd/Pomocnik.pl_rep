import { useMemo, useState } from 'react';
import { HandHeart, Plus, SearchX } from 'lucide-react';
import Header from './components/Header';
import FiltrBar from './components/FiltrBar';
import ZadanieCard from './components/ZadanieCard';
import ZadanieModal from './components/ZadanieModal';
import DodajZadanieModal from './components/DodajZadanieModal';
import MojProfilModal from './components/MojProfilModal';
import { WSTEPNE_ZADANIA } from './sampleData';
import type { Filters, PosterKind, Role, Task } from './types';

const EMPTY_FILTERS: Filters = {
  search: '',
  category: '',
  district: '',
  taskType: 'wszystkie',
};

export default function App() {
  const [role, setRole] = useState<Role>('senior');
  const [view, setView] = useState<'feed' | 'mine'>('feed');
  const [tasks, setTasks] = useState<Task[]>(WSTEPNE_ZADANIA);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [openTaskId, setOpenTaskId] = useState<string | null>(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [posterKind, setPosterKind] = useState<PosterKind>('senior');
  const [myOfferIds, setMyOfferIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3500);
  };

  const activeFilterCount = useMemo(
    () =>
      [filters.search, filters.category, filters.district].filter(Boolean).length +
      (filters.taskType !== 'wszystkie' ? 1 : 0),
    [filters],
  );

  const visibleTasks = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return tasks.filter((t) => {
      if (view === 'mine' && !t.mine) return false;
      if (filters.category && t.category !== filters.category) return false;
      if (filters.district && t.district !== filters.district) return false;
      if (filters.taskType === 'wolontariat' && t.taskType !== 'wolontariat') return false;
      if (filters.taskType === 'wynagrodzenie' && t.taskType !== 'wynagrodzenie') return false;
      if (q) {
        const hay = `${t.title} ${t.description} ${t.category} ${t.district} ${t.posterName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tasks, filters, view]);

  const openTask = tasks.find((t) => t.id === openTaskId) ?? null;

  const handleSubmitOffer = (message: string) => {
    if (!openTask) return;
    const now = new Date();
    const label = `dziś, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === openTask.id
          ? { ...t, offers: [...t.offers, { helperId: 'pom-tomek', message, submittedLabel: label }] }
          : t,
      ),
    );
    setMyOfferIds((prev) => [...prev, openTask.id]);
    showToast('Dziękujemy! Twoje zgłoszenie zostało wysłane.');
    setOpenTaskId(null);
  };

  const handleAcceptHelper = (helperId: string) => {
    if (!openTask) return;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === openTask.id ? { ...t, status: 'w_trakcie', acceptedHelperId: helperId } : t,
      ),
    );
    showToast('Pomocnik zaakceptowany. Dane kontaktowe zostały udostępnione.');
  };

  const handleCompleteTask = () => {
    if (!openTask) return;
    setTasks((prev) => prev.map((t) => (t.id === openTask.id ? { ...t, status: 'zakonczone' } : t)));
    showToast('Brawo! Zadanie zostało oznaczone jako zakończone.');
  };

  const handlePostTask = (
    data: Omit<Task, 'id' | 'status' | 'acceptedHelperId' | 'offers' | 'mine'>,
  ) => {
    const newTask: Task = {
      ...data,
      id: `zad-${Date.now()}`,
      status: 'otwarte',
      acceptedHelperId: null,
      offers: [],
      mine: true,
    };
    setTasks((prev) => [newTask, ...prev]);
    setShowPostModal(false);
    setView('mine');
    showToast('Ogłoszenie zostało dodane. Dziękujemy za zaufanie!');
  };

  return (
    <div className="min-h-screen">
      <Header
        role={role}
        onRoleChange={setRole}
        view={view}
        onViewChange={setView}
        onPost={() => setShowPostModal(true)}
        onProfile={() => setShowProfileModal(true)}
        myTasksCount={tasks.filter((t) => t.mine).length}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <section className="mb-6 overflow-hidden rounded-3xl border border-ink-200/70 bg-white shadow-card">
          <img
            src="https://images.pexels.com/photos/39191044/pexels-photo-39191044.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Uśmiechnięci seniorzy spędzający razem czas"
            className="h-56 w-full object-cover sm:h-72 lg:h-80"
            loading="eager"
          />
          <div className="p-6 sm:p-8">
            <h1 className="max-w-2xl text-[26px] font-extrabold leading-[1.25] text-ink-900 sm:text-[32px]">
              Sąsiedzka pomoc dla seniorów — od ręki, z sercem.
            </h1>
            <p className="mt-3 max-w-2xl text-[17px] text-ink-600 sm:text-[18px]">
              Zweryfikowani młodzi pomocnicy ze studenckimi legitymacjami pomagają seniorom z
              codziennymi zadaniami: wyprowadzą psa, zrobią zakupy czy towarzyszą na spacerze.
            </p>
          </div>
        </section>

        <FiltrBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(EMPTY_FILTERS)}
          activeCount={activeFilterCount}
        />

        {visibleTasks.length === 0 ? (
          <div className="mt-8 flex flex-col items-center gap-4 rounded-3xl border-2 border-dashed border-ink-200 bg-white p-10 text-center">
            <SearchX className="h-12 w-12 text-ink-200" />
            <p className="text-[19px] font-extrabold text-ink-900">
              Brak ogłoszeń spełniających kryteria
            </p>
            <p className="max-w-md text-[16px] text-ink-600">
              Spróbuj zmienić filtry albo poszukaj w innej dzielnicy — na pewno znajdzie się ktoś,
              kto chętnie pomoże.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilters(EMPTY_FILTERS);
                setView('feed');
              }}
              className="rounded-xl bg-emerald-600 px-6 py-3 text-[17px] font-extrabold text-white transition-colors hover:bg-emerald-700"
            >
              Wyczyść filtry
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleTasks.map((t) => (
              <ZadanieCard key={t.id} task={t} onOpen={() => setOpenTaskId(t.id)} />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowPostModal(true)}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-emerald-400 bg-emerald-50/60 px-6 py-5 text-[18px] font-extrabold text-emerald-800 transition-colors hover:bg-emerald-50"
        >
          <Plus className="h-6 w-6" />
          Potrzebujesz pomocy? Dodaj ogłoszenie
        </button>

        <footer className="mt-10 flex flex-col items-center gap-2 border-t border-ink-200/70 py-8 text-center text-[15px] text-ink-400">
          <p className="flex items-center gap-2 font-bold text-ink-600">
            <HandHeart className="h-5 w-5 text-emerald-600" />
            Pomocnik.pl
          </p>
          <p>Sąsiedzka pomoc z sercem — wersja demonstracyjna. Warszawa, 2026.</p>
        </footer>
      </main>

      {openTask && (
        <ZadanieModal
          task={openTask}
          role={role}
          onClose={() => setOpenTaskId(null)}
          onSubmitOffer={handleSubmitOffer}
          onAcceptHelper={handleAcceptHelper}
          onCompleteTask={handleCompleteTask}
          alreadyOffered={myOfferIds.includes(openTask.id)}
        />
      )}

      {showPostModal && (
        <DodajZadanieModal
          onClose={() => setShowPostModal(false)}
          onSubmit={handlePostTask}
          posterKind={posterKind}
          onPosterKindChange={setPosterKind}
        />
      )}

      {showProfileModal && role === 'helper' && <MojProfilModal onClose={() => setShowProfileModal(false)} />}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-2xl bg-ink-900 px-6 py-4 text-[17px] font-bold text-white shadow-2xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
