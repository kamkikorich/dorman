import { useEffect, useRef, useState } from 'react';

const MONTH_NAMES = [
  'JANUARI',
  'FEBRUARI',
  'MAC',
  'APRIL',
  'MEI',
  'JUN',
  'JULAI',
  'OGOS',
  'SEPTEMBER',
  'OKTOBER',
  'NOVEMBER',
  'DISEMBER',
];
const WEEKDAYS = ['ISN', 'SEL', 'RAB', 'KHA', 'JUM', 'SAB', 'AHD'];

function pad(value: number) {
  return String(value).padStart(2, '0');
}

export function formatIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
}

export function isoToCompactDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const [year, month, day] = value.split('-');
  return `${day}${month}${year}`;
}

function parseIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

function toIsoDate(year: number, month: number, day: number) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

function calendarWeeks(year: number, month: number) {
  const first = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leading = (first.getDay() + 6) % 7;
  const cells: Array<number | null> = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: Array<Array<number | null>> = [];
  for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));
  return weeks;
}

export function CalendarPopover({
  value,
  onChange,
  onClose,
}: {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
}) {
  const selected = parseIsoDate(value);
  const today = new Date();
  const [viewYear, setViewYear] = useState(selected?.getFullYear() ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(selected?.getMonth() ?? today.getMonth());

  const moveMonth = (direction: number) => {
    const next = new Date(viewYear, viewMonth + direction, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  return (
    <div className="calendar-popover no-print" role="dialog" aria-label="Pemilih tarikh">
      <div className="calendar-header">
        <button type="button" aria-label="Bulan sebelumnya" onClick={() => moveMonth(-1)}>
          ‹
        </button>
        <strong>
          {MONTH_NAMES[viewMonth]} {viewYear}
        </strong>
        <button type="button" aria-label="Bulan berikutnya" onClick={() => moveMonth(1)}>
          ›
        </button>
      </div>
      <div className="calendar-weekdays" aria-hidden="true">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="calendar-grid">
        {calendarWeeks(viewYear, viewMonth).flatMap((week, weekIndex) =>
          week.map((day, dayIndex) => {
            if (day === null) return <span key={`${weekIndex}-${dayIndex}`} className="calendar-empty" />;
            const iso = toIsoDate(viewYear, viewMonth, day);
            return (
              <button
                type="button"
                key={iso}
                className={iso === value ? 'calendar-day calendar-day-selected' : 'calendar-day'}
                onClick={() => {
                  onChange(iso);
                  onClose();
                }}
              >
                {day}
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}

export function DateSelect({
  id,
  value,
  onChange,
  className = '',
  ariaLabel,
  interactive = true,
}: {
  id: string;
  value: string;
  onChange?: (value: string) => void;
  className?: string;
  ariaLabel: string;
  interactive?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const displayValue = formatIsoDate(value);

  if (!interactive) {
    return <span className={`static-date-value dotted-date ${className}`}>{displayValue}</span>;
  }

  return (
    <span ref={rootRef} className={`date-select ${className}`}>
      <button
        type="button"
        id={id}
        className="date-select-trigger dotted-date"
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {displayValue}
      </button>
      {open ? (
        <CalendarPopover
          value={value}
          onChange={(nextValue) => onChange?.(nextValue)}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </span>
  );
}
