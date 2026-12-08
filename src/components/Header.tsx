import { useState } from 'react';
import { HandHeart, Plus, User, Users } from 'lucide-react';
import type { Role } from '../types';

interface Props {
  role: Role;
  onRoleChange: (role: Role) => void;
  view: 'feed' | 'mine';
  onViewChange: (view: 'feed' | 'mine') => void;
  onPost: () => void;
  onProfile: () => void;
  myTasksCount: number;
}

export default function Header({
  role,
  onRoleChange,
  view,
  onViewChange,
  onPost,
  onProfile,
  myTasksCount,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200/70 bg-cream-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-2.5" aria-label="Pomocnik.pl — strona główna">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white">
            <HandHeart className="h-6 w-6" />
          </span>
          <span className="text-[24px] font-extrabold tracking-tight text-ink-900">
            Pomocnik<span className="text-emerald-600">.pl</span>
          </span>
        </a>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {/* Przełącznik ról (wersja demonstracyjna) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={open}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-ink-200 bg-white px-3.5 py-2 text-[16px] font-bold text-ink-800 transition-colors hover:border-emerald-400"
            >
              {role === 'senior' ? (
                <Users className="h-5 w-5 text-emerald-600" />
              ) : (
                <User className="h-5 w-5 text-emerald-600" />
              )}
              <span className="hidden sm:inline">
                {role === 'senior' ? 'Senior / Rodzina' : 'Młody Pomocnik'}
              </span>
              <span className="sm:hidden">Rola</span>
            </button>
            {open && (
              <>
                <button
                  type="button"
                  aria-label="Zamknij menu ról"
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setOpen(false)}
                />
                <ul
                  role="listbox"
                  className="absolute right-0 z-20 mt-2 w-72 overflow-hidden rounded-2xl border border-ink-200 bg-white py-1 shadow-card-hover"
                >
                  <li role="option" aria-selected={role === 'senior'}>
                    <button
                      type="button"
                      onClick={() => {
                        onRoleChange('senior');
                        setOpen(false);
                      }}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-cream-100 ${
                        role === 'senior' ? 'bg-emerald-50' : ''
                      }`}
                    >
                      <Users className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <span>
                        <span className="block font-bold text-ink-900">Senior / Opiekun rodzinny</span>
                        <span className="block text-[14px] text-ink-600">
                          Dodaję ogłoszenia, wybieram pomocników.
                        </span>
                      </span>
                    </button>
                  </li>
                  <li role="option" aria-selected={role === 'helper'}>
                    <button
                      type="button"
                      onClick={() => {
                        onRoleChange('helper');
                        setOpen(false);
                      }}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-cream-100 ${
                        role === 'helper' ? 'bg-emerald-50' : ''
                      }`}
                    >
                      <User className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <span>
                        <span className="block font-bold text-ink-900">Młody Pomocnik</span>
                        <span className="block text-[14px] text-ink-600">
                          Przeglądam ogłoszenia, zgłaszam chęć pomocy.
                        </span>
                      </span>
                    </button>
                  </li>
                </ul>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onProfile}
            className="hidden min-h-[48px] items-center gap-2 rounded-xl border-2 border-ink-200 bg-white px-4 py-2 text-[16px] font-bold text-ink-800 transition-colors hover:border-emerald-400 md:flex"
          >
            <User className="h-5 w-5" />
            Mój profil
          </button>

          <button
            type="button"
            onClick={onPost}
            className="flex min-h-[48px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-[17px] font-extrabold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:px-5"
          >
            <Plus className="h-5 w-5" />
            Dodaj ogłoszenie
          </button>
        </div>

        <nav className="order-last flex w-full gap-2 sm:order-none sm:w-auto" aria-label="Nawigacja">
          <button
            type="button"
            onClick={() => onViewChange('feed')}
            aria-current={view === 'feed' ? 'page' : undefined}
            className={`min-h-[44px] flex-1 rounded-xl px-5 py-2 text-[17px] font-bold transition-colors sm:flex-none ${
              view === 'feed'
                ? 'bg-ink-900 text-white'
                : 'bg-white text-ink-600 hover:bg-cream-100'
            }`}
          >
            Ogłoszenia
          </button>
          <button
            type="button"
            onClick={() => onViewChange('mine')}
            aria-current={view === 'mine' ? 'page' : undefined}
            className={`min-h-[44px] flex-1 rounded-xl px-5 py-2 text-[17px] font-bold transition-colors sm:flex-none ${
              view === 'mine'
                ? 'bg-ink-900 text-white'
                : 'bg-white text-ink-600 hover:bg-cream-100'
            }`}
          >
            Moje zadania
            {myTasksCount > 0 && (
              <span className="ml-2 inline-flex items-center rounded-full bg-emerald-600 px-2 py-0.5 text-[14px] font-extrabold text-white">
                {myTasksCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
