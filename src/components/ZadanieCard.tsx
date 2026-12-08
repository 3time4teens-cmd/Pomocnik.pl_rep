import { Clock, HeartHandshake, MapPin, Users } from 'lucide-react';
import type { Task } from '../types';
import { ZadanieBadges } from './ZadanieBadges';

interface Props {
  task: Task;
  onOpen: () => void;
}

const STATUS_LABEL: Record<Task['status'], { label: string; cls: string }> = {
  otwarte: { label: 'Otwarte', cls: 'bg-emerald-100 text-emerald-800' },
  w_trakcie: { label: 'W trakcie', cls: 'bg-amber-100 text-amber-800' },
  zakonczone: { label: 'Zakończone', cls: 'bg-ink-50 text-ink-400' },
};

export function statusPill(status: Task['status']) {
  const s = STATUS_LABEL[status];
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[15px] font-bold ${s.cls}`}>
      {s.label}
    </span>
  );
}

export default function ZadanieCard({ task, onOpen }: Props) {
  const posterLine =
    task.posterKind === 'family'
      ? `${task.posterName} — dodane przez rodzinę ${task.posterForName ?? ''}`
      : `${task.posterName}${task.posterAgeNote ? `, ${task.posterAgeNote}` : ''}`;

  return (
    <article className="group flex flex-col gap-3 rounded-2xl border border-ink-200/70 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-card-hover">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ZadanieBadges task={task} />
        {statusPill(task.status)}
      </div>

      <h3 className="text-[20px] font-extrabold leading-[1.25] text-ink-900">{task.title}</h3>

      <p className="line-clamp-2 text-[16px] text-ink-600">{task.description}</p>

      <div className="grid gap-1.5 text-[16px] text-ink-600">
        <p className="flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 shrink-0 text-emerald-600" />
          {posterLine}
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="h-5 w-5 shrink-0 text-ink-400" />
          Warszawa, {task.district}
        </p>
        <p className="flex items-center gap-2">
          <Clock className="h-5 w-5 shrink-0 text-ink-400" />
          {task.preferredTime}
        </p>
        {task.offers.length > 0 && (
          <p className="flex items-center gap-2">
            <Users className="h-5 w-5 shrink-0 text-ink-400" />
            {task.offers.length === 1
              ? '1 osoba zgłosiła chęć pomocy'
              : `${task.offers.length} osoby zgłosiły chęć pomocy`}
          </p>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-2">
        <span className="text-[14px] text-ink-400">{task.createdAtLabel}</span>
        <button
          type="button"
          onClick={onOpen}
          className="rounded-xl bg-ink-900 px-5 py-2.5 text-[17px] font-bold text-white transition-colors hover:bg-emerald-700"
        >
          Zobacz szczegóły
        </button>
      </div>
    </article>
  );
}
