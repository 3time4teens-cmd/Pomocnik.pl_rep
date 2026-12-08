import { useState } from 'react';
import { HandHeart, Coins, Send } from 'lucide-react';
import { KATEGORIE, DZIELNICE } from '../sampleData';
import type { PosterKind, Task, TaskType } from '../types';
import Modal from './Modal';

interface Props {
  onClose: () => void;
  onSubmit: (task: Omit<Task, 'id' | 'status' | 'acceptedHelperId' | 'offers' | 'mine'>) => void;
  posterKind: PosterKind;
  onPosterKindChange: (kind: PosterKind) => void;
}

const inputCls =
  'w-full rounded-xl border-2 border-ink-200 bg-white px-4 py-3 text-[17px] text-ink-900 placeholder:text-ink-400 focus:border-emerald-500 focus:outline-none transition-colors min-h-[52px]';

export default function DodajZadanieModal({
  onClose,
  onSubmit,
  posterKind,
  onPosterKindChange,
}: Props) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(KATEGORIE[0]);
  const [taskType, setTaskType] = useState<TaskType>('wolontariat');
  const [reward, setReward] = useState('20');
  const [description, setDescription] = useState('');
  const [district, setDistrict] = useState(DZIELNICE[0]);
  const [preferredTime, setPreferredTime] = useState('');
  const [posterName, setPosterName] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!title.trim() || !description.trim() || !posterName.trim() || !preferredTime.trim()) {
      setError('Prosimy uzupełnić wszystkie pola oznaczone gwiazdką.');
      return;
    }
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      district,
      taskType,
      reward: taskType === 'wynagrodzenie' ? Math.max(5, parseInt(reward, 10) || 0) : null,
      posterName: posterName.trim(),
      posterKind,
      posterAgeNote: null,
      posterForName: posterKind === 'family' ? `dla ${posterName.trim()}` : null,
      preferredTime: preferredTime.trim(),
      contactPhone: '+48 600 100 200',
      contactAddress: 'ul. Przykładowa 1/2',
      createdAtLabel: 'Dodane przed chwilą',
    });
  };

  return (
    <Modal title="Dodaj ogłoszenie" onClose={onClose} wide>
      <div className="space-y-5">
        <p className="rounded-2xl bg-cream-100 p-4 text-[16px] text-ink-600">
          Wypełnij krótki formularz. Twoje zgłoszenie od razu pojawi się wśród ogłoszeń z okolicy.
        </p>

        <div>
          <p className="mb-2 text-[15px] font-bold text-ink-600">Dodaję jako:</p>
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                { kind: 'senior' as const, label: 'Senior' },
                { kind: 'family' as const, label: 'Rodzina' },
              ]
            ).map(({ kind }) => (
              <button
                key={kind}
                type="button"
                onClick={() => onPosterKindChange(kind)}
                aria-pressed={posterKind === kind}
                className={`rounded-xl border-2 px-4 py-3 text-[17px] font-bold transition-colors ${
                  posterKind === kind
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                    : 'border-ink-200 bg-white text-ink-600 hover:border-emerald-300'
                }`}
              >
                {kind === 'senior' ? 'Senior (dla siebie)' : 'Rodzina (dla bliskiej osoby)'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="f-tytul" className="mb-1 block text-[15px] font-bold text-ink-600">
            * Jaka pomoc jest potrzebna?
          </label>
          <input
            id="f-tytul"
            type="text"
            className={inputCls}
            placeholder="np. Wyprowadzenie psa w okolice parku"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="f-kat" className="mb-1 block text-[15px] font-bold text-ink-600">
              * Kategoria
            </label>
            <select
              id="f-kat"
              className={inputCls}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {KATEGORIE.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-dzl" className="mb-1 block text-[15px] font-bold text-ink-600">
              * Dzielnica
            </label>
            <select
              id="f-dzl"
              className={inputCls}
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            >
              {DZIELNICE.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-[15px] font-bold text-ink-600">
            * Czy zadanie jest płatne?
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setTaskType('wolontariat')}
              aria-pressed={taskType === 'wolontariat'}
              className={`flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-colors ${
                taskType === 'wolontariat'
                  ? 'border-emerald-600 bg-emerald-50'
                  : 'border-ink-200 bg-white hover:border-emerald-300'
              }`}
            >
              <HandHeart className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              <span>
                <span className="block font-extrabold text-ink-900">Wolontariat (bezpłatnie)</span>
                <span className="mt-0.5 block text-[15px] text-ink-600">
                  Sąsiedzka pomoc z serca, bez wynagrodzenia.
                </span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTaskType('wynagrodzenie')}
              aria-pressed={taskType === 'wynagrodzenie'}
              className={`flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-colors ${
                taskType === 'wynagrodzenie'
                  ? 'border-amber-500 bg-amber-50'
                  : 'border-ink-200 bg-white hover:border-amber-300'
              }`}
            >
              <Coins className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
              <span>
                <span className="block font-extrabold text-ink-900">Drobne wynagrodzenie</span>
                <span className="mt-0.5 block text-[15px] text-ink-600">
                  Kwota wręczana osobiście po wykonaniu zadania.
                </span>
              </span>
            </button>
          </div>
          {taskType === 'wynagrodzenie' && (
            <div className="mt-3 flex items-center gap-3">
              <label htmlFor="f-kwota" className="text-[15px] font-bold text-ink-600">
                Proponowana kwota:
              </label>
              <input
                id="f-kwota"
                type="number"
                min={5}
                step={5}
                inputMode="numeric"
                className="w-28 rounded-xl border-2 border-ink-200 px-3 py-2.5 text-[17px] font-bold text-ink-900 focus:border-amber-500 focus:outline-none"
                value={reward}
                onChange={(e) => setReward(e.target.value)}
              />
              <span className="font-bold text-ink-800">zł</span>
              <div className="flex gap-2">
                {['20', '30', '50'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setReward(r)}
                    className={`rounded-full border-2 px-3.5 py-1.5 text-[15px] font-bold transition-colors ${
                      reward === r
                        ? 'border-amber-500 bg-amber-100 text-amber-800'
                        : 'border-ink-200 text-ink-600 hover:border-amber-300'
                    }`}
                  >
                    {r} zł
                  </button>
                ))}
              </div>
            </div>
          )}
        </fieldset>

        <div>
          <label htmlFor="f-opis" className="mb-1 block text-[15px] font-bold text-ink-600">
            * Opis zadania
          </label>
          <textarea
            id="f-opis"
            rows={4}
            className={`${inputCls} min-h-[120px]`}
            placeholder="Opisz krótko, na czym polega pomoc, gdzie i kiedy..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="f-czas" className="mb-1 block text-[15px] font-bold text-ink-600">
              * Preferowany termin
            </label>
            <input
              id="f-czas"
              type="text"
              className={inputCls}
              placeholder="np. Dzisiaj, 16:00–18:00"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="f-nazwa" className="mb-1 block text-[15px] font-bold text-ink-600">
              * {posterKind === 'senior' ? 'Imię i nazwisko seniora' : 'Imię i nazwisko osoby potrzebującej'}
            </label>
            <input
              id="f-nazwa"
              type="text"
              className={inputCls}
              placeholder="np. Krystyna Malec"
              value={posterName}
              onChange={(e) => setPosterName(e.target.value)}
            />
          </div>
        </div>

        <p className="rounded-2xl bg-ink-50 p-4 text-[15px] text-ink-600">
          Twoje dane kontaktowe (telefon i dokładny adres) nie będą widoczne publicznie — pokażemy
          je dopiero wybranemu pomocnikowi po akceptacji zgłoszenia.
        </p>

        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-[16px] font-bold text-red-700">{error}</p>
        )}

        <button
          type="button"
          onClick={submit}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 text-[18px] font-extrabold text-white transition-colors hover:bg-emerald-700"
        >
          <Send className="h-5 w-5" />
          Opublikuj ogłoszenie
        </button>
      </div>
    </Modal>
  );
}
