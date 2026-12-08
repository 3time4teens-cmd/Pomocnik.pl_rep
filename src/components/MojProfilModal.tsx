import { BadgeCheck, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import Modal from './Modal';

const JA_POMOCNIK = {
  name: 'Tomasz Zieliński (Ty)',
  school: 'Uniwersytet Warszawski, II rok prawa',
  bio: 'Cześć, jestem Tomek. Mieszkam na Służewie, dojeżdżam rowerem. W wolne popołudnia chętnie wyprowadzę psa, zrobię zakupy albo pójdę z Wami do urzędu. Zawsze dzwonię przed wizytą i przychodzę o umówionej godzinie.',
  completedTasks: 14,
  verifications: [
    'Zweryfikowana legitymacja studencka',
    'Zweryfikowany telefon',
    'Zaświadczenie o niekaralności',
  ],
  initials: 'TZ',
  district: 'Mokotów',
};

export default function MojProfilModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Mój profil pomocnika" onClose={onClose} wide>
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[22px] font-extrabold text-white">
            {JA_POMOCNIK.initials}
          </span>
          <div>
            <p className="text-[20px] font-extrabold text-ink-900">{JA_POMOCNIK.name}</p>
            <p className="flex items-center gap-1.5 text-[15px] text-ink-600">
              <GraduationCap className="h-4 w-4" />
              {JA_POMOCNIK.school}
            </p>
            <p className="flex items-center gap-1.5 text-[15px] text-ink-400">
              <MapPin className="h-4 w-4" />
              Warszawa, {JA_POMOCNIK.district}
            </p>
          </div>
        </div>

        <p className="text-[17px] leading-relaxed text-ink-800">{JA_POMOCNIK.bio}</p>

        <p className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 font-extrabold text-emerald-800">
          <Briefcase className="h-6 w-6" />
          Wykonane zadania: {JA_POMOCNIK.completedTasks}
        </p>

        <div>
          <p className="mb-2 text-[16px] font-extrabold text-ink-900">Moje weryfikacje</p>
          <ul className="space-y-2">
            {JA_POMOCNIK.verifications.map((v) => (
              <li
                key={v}
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-[16px] font-semibold text-ink-800"
              >
                <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-600" />
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}
