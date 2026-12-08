import { useState } from 'react';
import { BadgeCheck, Briefcase, GraduationCap, HeartHandshake, MapPin, Phone, Home, Send, Info } from 'lucide-react';
import type { Helper, Task } from '../types';
import { POMOCNICY, SZABLONY_WIADOMOSCI } from '../sampleData';
import Modal from './Modal';
import { ZadanieBadges } from './ZadanieBadges';
import { statusPill } from './ZadanieCard';

interface Props {
  task: Task;
  role: 'senior' | 'helper';
  onClose: () => void;
  onSubmitOffer: (message: string) => void;
  onAcceptHelper: (helperId: string) => void;
  onCompleteTask: () => void;
  alreadyOffered: boolean;
}

function HelperMini({ helper }: { helper: Helper }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-ink-200/70 p-3">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[17px] font-extrabold text-emerald-800">
        {helper.initials}
      </span>
      <div className="min-w-0">
        <p className="truncate font-bold text-ink-900">{helper.name}</p>
        <p className="truncate text-[15px] text-ink-400">{helper.school}</p>
      </div>
    </div>
  );
}

function HelperProfile({ helper }: { helper: Helper }) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[19px] font-extrabold text-white">
          {helper.initials}
        </span>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[18px] font-extrabold text-ink-900">
            {helper.name}
            <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-600" />
          </p>
          <p className="flex items-center gap-1.5 text-[15px] text-ink-600">
            <GraduationCap className="h-4 w-4 shrink-0" />
            {helper.school}
          </p>
        </div>
      </div>
      <p className="mt-3 text-[16px] leading-relaxed text-ink-800">{helper.bio}</p>
      <p className="mt-3 flex items-center gap-2 font-bold text-emerald-800">
        <Briefcase className="h-5 w-5" />
        Wykonane zadania: {helper.completedTasks}
      </p>
      <ul className="mt-2 space-y-1.5">
        {helper.verifications.map((v) => (
          <li key={v} className="flex items-start gap-2 text-[15px] text-ink-600">
            <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            {v}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ZadanieModal({
  task,
  role,
  onClose,
  onSubmitOffer,
  onAcceptHelper,
  onCompleteTask,
  alreadyOffered,
}: Props) {
  const [message, setMessage] = useState('');
  const accepted = task.acceptedHelperId
    ? POMOCNICY.find((h) => h.id === task.acceptedHelperId)
    : null;

  const submit = () => {
    const text = message.trim() || SZABLONY_WIADOMOSCI[0];
    onSubmitOffer(text);
  };

  return (
    <Modal title="Szczegóły ogłoszenia" onClose={onClose} wide>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <ZadanieBadges task={task} />
          {statusPill(task.status)}
        </div>

        <h3 className="text-[24px] font-extrabold leading-[1.25] text-ink-900">{task.title}</h3>

        <p className="text-[17px] leading-relaxed text-ink-800">{task.description}</p>

        <dl className="grid gap-2 rounded-2xl bg-cream-100 p-4 text-[16px] text-ink-800 sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <dt className="sr-only">Dodane przez</dt>
              <dd>
                {task.posterKind === 'family' ? (
                  <>
                    <span className="font-bold">{task.posterName}</span> — {task.posterForName}
                  </>
                ) : (
                  <>
                    <span className="font-bold">{task.posterName}</span>
                    {task.posterAgeNote ? `, ${task.posterAgeNote}` : ''}
                  </>
                )}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ink-400" />
            <div>
              <dt className="sr-only">Miejsce</dt>
              <dd>Warszawa, {task.district}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-ink-400" />
            <div>
              <dt className="sr-only">Termin</dt>
              <dd>{task.preferredTime}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-ink-400" />
            <div>
              <dt className="sr-only">Dodano</dt>
              <dd>{task.createdAtLabel}</dd>
            </div>
          </div>
        </dl>

        {task.status === 'w_trakcie' && accepted && (
          <section className="space-y-3">
            <h4 className="text-[18px] font-extrabold text-ink-900">Pomocnik przyjęty</h4>
            <HelperProfile helper={accepted} />
            <div className="rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50 p-4">
              <p className="font-bold text-emerald-900">Dane kontaktowe i adres</p>
              <p className="mt-2 flex items-center gap-2 text-[17px] text-ink-800">
                <Phone className="h-5 w-5 shrink-0 text-emerald-700" /> {task.contactPhone}
              </p>
              <p className="mt-1 flex items-center gap-2 text-[17px] text-ink-800">
                <Home className="h-5 w-5 shrink-0 text-emerald-700" /> {task.contactAddress},{' '}
                Warszawa {task.district}
              </p>
              {task.taskType === 'wynagrodzenie' && (
                <p className="mt-2 text-[15px] text-ink-600">
                  Uzgodnione wynagrodzenie: <strong>{task.reward} zł</strong> — płatne osobiście po
                  wykonaniu zadania.
                </p>
              )}
            </div>
          </section>
        )}

        {task.status === 'otwarte' && (
          <p className="flex items-start gap-2 rounded-2xl bg-ink-50 p-4 text-[15px] text-ink-600">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-ink-400" />
            Dokładny adres i numer telefonu zostaną udostępnione dopiero po zaakceptowaniu
            pomocnika.
          </p>
        )}

        {/* Widok seniora / rodziny: zgłoszenia pomocników */}
        {task.mine && task.status === 'otwarte' && (
          <section className="space-y-3">
            <h4 className="text-[18px] font-extrabold text-ink-900">
              Zgłoszenia pomocników ({task.offers.length})
            </h4>
            {task.offers.length === 0 && (
              <p className="rounded-2xl bg-cream-100 p-4 text-[16px] text-ink-600">
                Nikt jeszcze się nie zgłosił. Powiadomimy Cię, gdy pojawi się pierwszy pomocnik.
              </p>
            )}
            {task.offers.map((offer) => {
              const helper = POMOCNICY.find((h) => h.id === offer.helperId);
              if (!helper) return null;
              return (
                <div key={offer.helperId} className="rounded-2xl border border-ink-200/70 p-4">
                  <HelperMini helper={helper} />
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-800">
                    „{offer.message}”
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[14px] text-ink-400">
                      Zgłoszono {offer.submittedLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAcceptHelper(offer.helperId)}
                      className="rounded-xl bg-emerald-600 px-5 py-2.5 text-[17px] font-bold text-white transition-colors hover:bg-emerald-700"
                    >
                      Akceptuj pomocnika
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Widok młodego pomocnika */}
        {role === 'helper' && !task.mine && task.status === 'otwarte' && (
          <section className="space-y-3">
            {alreadyOffered ? (
              <p className="rounded-2xl bg-emerald-50 p-4 text-[16px] font-bold text-emerald-800">
                Już zgłosiłeś chęć pomocy przy tym ogłoszeniu. Poczekaj na odpowiedź osoby dodającej.
              </p>
            ) : (
              <>
                <h4 className="text-[18px] font-extrabold text-ink-900">Chcę pomóc</h4>
                <label htmlFor="wiadomosc" className="block text-[15px] font-bold text-ink-600">
                  Twoja wiadomość do seniora
                </label>
                <textarea
                  id="wiadomosc"
                  rows={4}
                  className="w-full rounded-xl border-2 border-ink-200 px-4 py-3 text-[17px] text-ink-900 placeholder:text-ink-400 focus:border-emerald-500 focus:outline-none transition-colors"
                  placeholder="Napisz krótko, dlaczego chcesz pomóc..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <div className="flex flex-wrap gap-2">
                  {SZABLONY_WIADOMOSCI.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setMessage(s)}
                      className="rounded-full border-2 border-emerald-200 bg-emerald-50 px-4 py-2 text-[15px] font-semibold text-emerald-800 transition-colors hover:border-emerald-400"
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={submit}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-[18px] font-extrabold text-white transition-colors hover:bg-emerald-700"
                >
                  <Send className="h-5 w-5" />
                  Wyślij zgłoszenie
                </button>
              </>
            )}
          </section>
        )}

        {role === 'helper' && task.status === 'w_trakcie' && accepted && (
          <p className="rounded-2xl bg-emerald-50 p-4 text-[16px] font-bold text-emerald-800">
            {accepted.id === 'pom-tomek'
              ? 'To Twoje zadanie! Zadzwoń pod podany numer i ustal szczegóły.'
              : 'To zadanie zostało już przyjęte przez innego pomocnika.'}
          </p>
        )}

        {/* Zakończ zadanie — dla własnych ogłoszeń w trakcie */}
        {task.mine && task.status === 'w_trakcie' && (
          <button
            type="button"
            onClick={onCompleteTask}
            className="w-full rounded-xl bg-ink-900 px-5 py-3.5 text-[18px] font-extrabold text-white transition-colors hover:bg-emerald-700"
          >
            Zadanie wykonane — oznacz jako zakończone
          </button>
        )}

        {task.status === 'zakonczone' && accepted && (
          <p className="rounded-2xl bg-cream-100 p-4 text-[16px] text-ink-600">
            To ogłoszenie zostało zakończone. Dziękujemy za życzliwość i za to, że budujecie
            sąsiedzką społeczność!
          </p>
        )}
      </div>
    </Modal>
  );
}
