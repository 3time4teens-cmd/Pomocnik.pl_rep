import type { Task } from '../types';

export function ZadanieBadges({ task }: { task: Task }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {task.taskType === 'wolontariat' ? (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[15px] font-bold text-emerald-800">
          Wolontariat
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-[15px] font-bold text-amber-800">
          Wynagrodzenie: {task.reward} zł
        </span>
      )}
      <span className="inline-flex items-center rounded-full bg-ink-50 px-3 py-1 text-[15px] font-semibold text-ink-600">
        {task.category}
      </span>
    </div>
  );
}
