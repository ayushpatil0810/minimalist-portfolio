"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/ease";

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type Contribution = {
  date: string;
  count: number;
  level: ContributionLevel;
};

const DEFAULT_ACCENT = "#39d353";
const DEFAULT_CELL_SIZE = 11;
const DEFAULT_MONTHS = 12;
const WEEKS_PER_MONTH = 365.25 / 12 / 7;
const MIN_CARD_WIDTH = 320;
const MIN_LABEL_WEEKS = 3;
const CARD_PADDING = 40;

const gapFor = (cellSize: number) => Math.max(2, Math.round(cellSize / 4));
// never zero: weeks.slice(-0) would hand back the whole history instead of nothing
const weeksFor = (months: number) =>
  Math.max(1, Math.ceil(months * WEEKS_PER_MONTH));

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const CELL_FADE = { duration: 0.18, ease: EASE_OUT } as const;
const CELL_RADIUS = "rounded-[3px]";
const cellFrameClasses = (level: ContributionLevel) =>
  level === 0
    ? "relative shrink-0 bg-neutral-100/80 shadow-[0_0_0_1px_rgba(0,0,0,0.045),0_1px_1px_rgba(0,0,0,0.025)] dark:bg-zinc-800/60 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_1px_1px_rgba(0,0,0,0.22)]"
    : "relative shrink-0 bg-neutral-100/80 shadow-[0_0_0_1px_rgba(0,0,0,0.055),0_1px_1.5px_rgba(0,0,0,0.05)] dark:bg-zinc-800/75 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_1px_2px_rgba(0,0,0,0.38)]";
const cellBevelClasses = (level: ContributionLevel) =>
  level === 0
    ? "pointer-events-none absolute inset-0 rounded-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-1px_0_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_-1px_0_rgba(0,0,0,0.2)]"
    : "pointer-events-none absolute inset-0 rounded-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(0,0,0,0.09)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-1px_1px_rgba(0,0,0,0.28)]";
const TOOLTIP_FADE = { duration: 0.12, ease: EASE_OUT } as const;
const TOOLTIP_EDGE = 8;
const COLUMN_STAGGER = 0.008;
const LABEL_REVEAL = { duration: 0.28, ease: EASE_OUT } as const;

const LEVELS = [0, 1, 2, 3, 4] as const;

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function toMonthLabels(weeks: Contribution[][]) {
  const labels: (string | null)[] = weeks.map(() => null);
  const monthAt = (index: number) => weeks[index]?.[0]?.date.slice(5, 7);

  let start = 0;
  for (let i = 1; i <= weeks.length; i++) {
    if (i < weeks.length && monthAt(i) === monthAt(start)) continue;
    // a shorter run is narrower than the label itself, so it would sit under the next month
    if (i - start >= MIN_LABEL_WEEKS) {
      labels[start] = MONTH_NAMES[Number(monthAt(start)) - 1] ?? null;
    }
    start = i;
  }

  return labels;
}

const LEVEL_OPACITY: Record<ContributionLevel, number> = {
  0: 0,
  1: 0.3,
  2: 0.52,
  3: 0.76,
  4: 1,
};

type LevelStyle = { backgroundColor: string; opacity: number };

type HoveredDay = { day: Contribution; x: number; y: number };

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function describeDay({ count, date }: Contribution) {
  const noun = count === 1 ? "contribution" : "contributions";
  return `${count} ${noun} on ${DATE_FORMAT.format(new Date(`${date}T00:00:00`))}`;
}

const CALENDAR_API = "https://github-contributions-api.jogruber.de/v4";
const CALENDAR_DAYS = 366;
const MAX_CALENDAR_RECORDS = CALENDAR_DAYS + 7;

type CalendarResult = { login: string; days: Contribution[] | null };

function isContribution(day: unknown): day is Contribution {
  return !!day && typeof day === "object"
    && "date" in day && typeof day.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day.date)
    && isCalendarDate(day.date)
    && "count" in day && typeof day.count === "number" && Number.isSafeInteger(day.count) && day.count >= 0
    && "level" in day && typeof day.level === "number" && Number.isInteger(day.level) && day.level >= 0 && day.level <= 4;
}

function isCalendarDate(date: string) {
  const time = Date.parse(date);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date;
}

async function fetchCalendar(login: string, signal: AbortSignal) {
  const response = await fetch(CALENDAR_API + "/" + encodeURIComponent(login) + "?y=last", { signal });
  if (!response.ok) throw new Error("GitHub activity request failed");

  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || !("contributions" in data)) {
    throw new Error("GitHub activity response is missing contributions");
  }
  const days: unknown = data.contributions;
  if (!Array.isArray(days) || days.length > MAX_CALENDAR_RECORDS || !days.every(isContribution)) {
    throw new Error("GitHub activity response has invalid contributions");
  }

  // The provider may pad the rolling year with the start of its first week.
  const ordered = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const last = ordered.at(-1);
  if (!last) return [];
  const cutoff = new Date(last.date);
  cutoff.setUTCDate(cutoff.getUTCDate() - CALENDAR_DAYS + 1);
  const earliest = cutoff.toISOString().slice(0, 10);
  const byDate = new Map(ordered.map((day) => [day.date, day]));
  return [...byDate.values()].filter(({ date }) => date >= earliest);
}

function useGitHubCalendar(login?: string) {
  const [result, setResult] = React.useState<CalendarResult>();

  React.useEffect(() => {
    if (!login) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    let current = true;

    fetchCalendar(login, controller.signal)
      .then((days) => {
        if (current) setResult({ login, days });
      })
      .catch(() => {
        if (current) setResult({ login, days: null });
      })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      current = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [login]);

  return result && result.login === login ? result.days : undefined;
}

function toScale(accent: string | string[]): LevelStyle[] {
  if (typeof accent === "string") {
    return LEVELS.map((level) => ({
      backgroundColor: accent,
      opacity: LEVEL_OPACITY[level],
    }));
  }

  const colors = accent.length > 4 ? accent : ["transparent", ...accent];
  return LEVELS.map((level) => {
    const color = colors[level] ?? colors.at(-1) ?? "transparent";
    return { backgroundColor: color, opacity: color === "transparent" ? 0 : 1 };
  });
}

function toWeeks(contributions: Contribution[]) {
  const weeks = new Map<string, Contribution[]>();
  for (const day of contributions) {
    const sunday = new Date(day.date);
    sunday.setUTCDate(sunday.getUTCDate() - sunday.getUTCDay());
    const key = sunday.toISOString().slice(0, 10);
    const week = weeks.get(key);
    if (week) week.push(day);
    else weeks.set(key, [day]);
  }
  return [...weeks.values()];
}

function useFittedColumns(cellSize: number, gap: number) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [columns, setColumns] = React.useState<number>();

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () =>
      setColumns(
        Math.max(1, Math.floor((el.clientWidth + gap) / (cellSize + gap))),
      );

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [cellSize, gap]);

  return [ref, columns] as const;
}

const Tooltip = ({
  hovered,
  reduceMotion,
}: {
  hovered: HoveredDay;
  reduceMotion: boolean | null;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [left, setLeft] = React.useState(hovered.x);

  useIsoLayoutEffect(() => {
    const half = (ref.current?.offsetWidth ?? 0) / 2;
    const edge = TOOLTIP_EDGE + half;
    setLeft(Math.min(Math.max(hovered.x, edge), window.innerWidth - edge));
  }, [hovered]);

  return createPortal(
    <div
      className="pointer-events-none fixed z-50"
      style={{
        left,
        top: hovered.y,
        transform: "translate(-50%, calc(-100% - 8px))",
      }}
    >
      <motion.div
        ref={ref}
        className="whitespace-nowrap rounded-xl bg-neutral-900 px-2.5 py-1 font-mono text-[11px] font-normal text-neutral-100 shadow-[0_6px_18px_-4px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] dark:bg-neutral-100 dark:text-neutral-900 dark:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.6)]"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        transition={reduceMotion ? { duration: 0 } : TOOLTIP_FADE}
      >
        {describeDay(hovered.day)}
      </motion.div>
    </div>,
    document.body,
  );
};

const ContributionGrid = ({
  contributions,
  scale,
  cellSize,
  months,
  showMonths,
  label,
  reduceMotion,
}: {
  contributions: Contribution[];
  scale: LevelStyle[];
  cellSize: number;
  months: number;
  showMonths: boolean;
  label: string;
  reduceMotion: boolean | null;
}) => {
  const weeks = React.useMemo(() => toWeeks(contributions), [contributions]);
  const gap = gapFor(cellSize);
  const [ref, columns] = useFittedColumns(cellSize, gap);
  const [hovered, setHovered] = React.useState<HoveredDay>();

  const cap = Math.min(weeks.length, weeksFor(months));
  const visible = weeks.slice(-Math.min(cap, columns ?? cap));
  const sweepEnd = (visible.length - 1) * COLUMN_STAGGER + CELL_FADE.duration;

  const hover = (day: Contribution) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const cell = event.currentTarget.getBoundingClientRect();
    setHovered({ day, x: cell.left + cell.width / 2, y: cell.top });
  };

  return (
    <div
      ref={ref}
      data-slot="github-activity-grid"
      role="img"
      aria-label={label}
      className="relative"
    >
      {showMonths && (
        <motion.div
          className="flex justify-center"
          style={{ gap, marginBottom: gap }}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            ...LABEL_REVEAL,
            delay: reduceMotion ? 0 : sweepEnd * 0.6,
          }}
        >
          {toMonthLabels(visible).map((month, index) => (
            <div
              key={index}
              className="relative h-3.5 shrink-0"
              style={{ width: cellSize }}
            >
              {month && (
                <span className="absolute left-0 top-0 font-mono text-[10px] leading-none text-muted-foreground">
                  {month}
                </span>
              )}
            </div>
          ))}
        </motion.div>
      )}

      <div
        className="flex justify-center overflow-hidden py-0.5 px-0.5 -mx-0.5"
        style={{ gap }}
        onPointerLeave={() => setHovered(undefined)}
      >
        {visible.map((week, weekIndex) => (
          <div key={week[0]?.date} className="grid grid-rows-7" style={{ gap, height: cellSize * 7 + gap * 6 }}>
            {week.map((day) => (
              <motion.div
                key={day.date}
                onPointerEnter={hover(day)}
                className={cn(
                  CELL_RADIUS,
                  cellFrameClasses(day.level),
                  !reduceMotion &&
                    "transition-transform duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px",
                )}
                style={{ width: cellSize, height: cellSize, gridRow: new Date(day.date).getUTCDay() + 1 }}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  ...CELL_FADE,
                  delay: reduceMotion ? 0 : weekIndex * COLUMN_STAGGER,
                }}
              >
                <div
                  className={cn("h-full w-full", CELL_RADIUS)}
                  style={scale[day.level] ?? scale[0]}
                />
                <span
                  className={cellBevelClasses(day.level)}
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {hovered && (
          <Tooltip
            key="tooltip"
            hovered={hovered}
            reduceMotion={reduceMotion}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export type GitHubActivityProps = React.ComponentProps<"div"> & {
  username?: string;
  contributions?: Contribution[];
  year?: number;
  accent?: string | string[];
  cellSize?: number;
  months?: number;
  showMonths?: boolean;
};

const GitHubActivity = ({
  className,
  username,
  contributions: contributionsProp = [],
  year,
  accent = DEFAULT_ACCENT,
  cellSize = DEFAULT_CELL_SIZE,
  months = DEFAULT_MONTHS,
  showMonths = false,
  style,
  ...props
}: GitHubActivityProps) => {
  const reduceMotion = useReducedMotion();

  const fetched = useGitHubCalendar(
    contributionsProp.length ? undefined : username,
  );
  const contributions = contributionsProp.length ? contributionsProp : (fetched ?? contributionsProp);
  const isLoading = Boolean(username && !contributionsProp.length && fetched === undefined);
  const status = contributions.length > 0
    ? null
    : isLoading
      ? "Loading GitHub activity…"
      : fetched === null
        ? "GitHub activity is temporarily unavailable."
        : "No contributions in this period.";

  const scale = React.useMemo(() => toScale(accent), [accent]);

  const total = React.useMemo(
    () => contributions.reduce((sum, day) => sum + day.count, 0),
    [contributions],
  );

  const firstDay = contributions[0]?.date;
  const lastDay = contributions.at(-1)?.date;
  const period = year ? String(year) : firstDay && lastDay
    ? DATE_FORMAT.formatRange(new Date(firstDay + "T12:00:00"), new Date(lastDay + "T12:00:00"))
    : "";
  const activeDays = contributions.filter((day) => day.count > 0).length;
  const noun = total === 1 ? "contribution" : "contributions";

  const gap = gapFor(cellSize);
  const columns = Math.min(
    status ? weeksFor(months) : Math.ceil(contributions.length / 7),
    weeksFor(months),
  );
  const width = Math.max(
    MIN_CARD_WIDTH,
    columns * (cellSize + gap) - gap + CARD_PADDING,
  );

  return (
    <div
      data-slot="github-activity"
      className={cn(
        "relative max-w-full overflow-hidden rounded-2xl bg-white p-5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03),0_8px_20px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-zinc-900/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_2px_6px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.07)]",
        className,
      )}
      style={{ width, ...style }}
      {...props}
    >
      <div className={cn("flex flex-wrap items-start justify-between gap-x-4 gap-y-2 px-0.5", !status && "mb-4")}>
        <div role="status" className="min-w-0 text-sm text-muted-foreground">
          {status ?? (
            <>
              <p className="font-medium text-foreground">{total.toLocaleString("en-US")} {noun}</p>
              <p className="mt-1 text-xs leading-relaxed">
                {period} · {activeDays.toLocaleString("en-US")} {activeDays === 1 ? "active day" : "active days"}
              </p>
            </>
          )}
        </div>

        {!status && (
          <div
            className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground"
            aria-hidden="true"
          >
            <span>less</span>
            <div className="flex items-center gap-[3px]">
              {LEVELS.map((level) => (
                <span
                  key={level}
                  className={cn("size-3", CELL_RADIUS, cellFrameClasses(level))}
                >
                  <span
                    className={cn("block size-full", CELL_RADIUS)}
                    style={scale[level]}
                  />
                  <span className={cellBevelClasses(level)} />
                </span>
              ))}
            </div>
            <span>more</span>
          </div>
        )}
      </div>

      {(!status || isLoading) && (
        <div style={{ minHeight: cellSize * 7 + gap * 6 + (showMonths ? 22 : 0) }}>
          {!status && (
            <ContributionGrid
              contributions={contributions}
              scale={scale}
              cellSize={cellSize}
              months={months}
              showMonths={showMonths}
              label="GitHub contribution calendar"
              reduceMotion={reduceMotion}
            />
          )}
        </div>
      )}
    </div>
  );
};

export { GitHubActivity };
export default GitHubActivity;
