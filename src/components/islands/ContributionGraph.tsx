"use client";

import { useState } from "react";
import useSWR from "swr";
import type { ContributionGraphData } from "@/lib/github/contributions";
import { numberWithDelimiter } from "@/lib/format";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface ContributionGraphProps {
  years: Array<{ year: number; data?: ContributionGraphData }>;
  /** Initially-selected year (the page passes the current calendar year). */
  defaultYear: number;
}

// ---------------------------------------------------------------------------
// UTC date formatting helper
//
// REQUIRED: day strings are UTC midnight; local formatting shifts the date
// by a day in negative-offset timezones.  All formatting uses timeZone:"UTC".
// ---------------------------------------------------------------------------

function formatUTC(dateStr: string, opts: Intl.DateTimeFormatOptions): string {
  return new Date(dateStr + "T00:00:00Z").toLocaleDateString("en-US", {
    timeZone: "UTC",
    ...opts,
  });
}

// Helpers for the three formats used in the Rails partial
const fmtFull = (d: string) =>
  formatUTC(d, { month: "short", day: "numeric", year: "numeric" }); // "Jan 5, 2026"
const fmtMonthDay = (d: string) =>
  formatUTC(d, { month: "short", day: "numeric" }); // "Jan 5"
const fmtMonth = (d: string) => formatUTC(d, { month: "short" }); // "Jan"

async function fetchYear(url: string): Promise<ContributionGraphData> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Contribution request failed: ${response.status}`);
  return response.json();
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function ContributionGraph({ years, defaultYear }: ContributionGraphProps) {
  const [selectedYear, setSelectedYear] = useState<number>(defaultYear);
  const [showDaily, setShowDaily] = useState(false);

  const selected = years.find((y) => y.year === selectedYear) ?? years[0];
  const pendingYear = selected && !selected.data ? selected.year : null;
  const { data: fetched, error, mutate } = useSWR<ContributionGraphData>(
    pendingYear === null ? null : `/api/contributions/${pendingYear}`,
    fetchYear,
    { revalidateOnFocus: false, revalidateIfStale: false, shouldRetryOnError: false },
  );
  if (!selected || (selected.data && !selected.data.weeks.length)) return null;

  const data = selected.data ?? fetched;
  const yearTabs = (
    <div className="year-tabs" role="group" aria-label="Contribution year">
      {years.map(({ year }) => (
        <button
          key={year}
          type="button"
          aria-pressed={selected.year === year}
          className={"year-tab" + (selected.year === year ? " year-tab-active" : "")}
          onClick={() => setSelectedYear(year)}
        >
          {year}
        </button>
      ))}
    </div>
  );

  if (!data) {
    return (
      <div className="contribution-container">
        {yearTabs}
        <p role="status" className="text-sm">{error ? `Could not load contributions for ${selected.year}.` : `Loading contributions for ${selected.year}…`}</p>
        {error && <button type="button" className="year-tab" onClick={() => void mutate()}>Try again</button>}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 1. Busiest day — first element with the maximum count (Ruby max_by
  //    returns the FIRST max on ties → strict `>` fold keeps the first).
  // -------------------------------------------------------------------------
  const allDays = data.weeks.flat();
  let busiest: (typeof allDays)[number] | undefined;
  for (const d of allDays) {
    if (busiest === undefined || d.count > busiest.count) {
      busiest = d;
    }
  }
  // If the max count is 0, no "busiest" to highlight
  if (busiest && busiest.count === 0) busiest = undefined;

  // -------------------------------------------------------------------------
  // 2. Month labels — first day of each week, deduplicated consecutively
  // -------------------------------------------------------------------------
  const monthsInOrder: string[] = [];
  for (const week of data.weeks) {
    const firstDay = week[0];
    if (!firstDay) continue;
    const monthKey = fmtMonth(firstDay.date);
    if (monthsInOrder[monthsInOrder.length - 1] !== monthKey) {
      monthsInOrder.push(monthKey);
    }
  }

  // -------------------------------------------------------------------------
  // 3. Year label (mirrors Rails selected_year == "last" conditional)
  // -------------------------------------------------------------------------
  // Use selected.year (always in sync with `data`) rather than the raw
  // selectedYear state, which can be stale if the find() above fell back.
  const yearLabel =
    data.selectedYear === "last" ? "in the last year" : `in ${selected.year}`;

  // -------------------------------------------------------------------------
  // 4. Streak badge — has_previous separator logic from Rails
  // -------------------------------------------------------------------------
  let hasPrevious = false;
  const streakSegments: React.ReactNode[] = [];

  if (data.currentStreak > 0) {
    streakSegments.push(
      <span key="fire" className="streak-fire">🔥</span>,
      <span key="current" className="streak-current">{data.currentStreak}-day streak</span>,
    );
    hasPrevious = true;
  }

  if (data.longestStreak > 0) {
    if (hasPrevious) {
      streakSegments.push(<span key="sep1" className="streak-separator">•</span>);
    }
    streakSegments.push(
      <span key="longest" className="streak-longest">Longest: {data.longestStreak} days</span>,
    );
    hasPrevious = true;
  }

  if (busiest && busiest.count > 0) {
    if (hasPrevious) {
      streakSegments.push(<span key="sep2" className="streak-separator">•</span>);
    }
    streakSegments.push(
      <span key="best" className="streak-best">
        Best: {busiest.count} on {fmtMonthDay(busiest.date)}
      </span>,
    );
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  return (
    <div className="contribution-container">
      {yearTabs}

      {/* Streak badge */}
      <div className="streak-badge">{streakSegments}</div>

      <div
        className="contribution-graph"
        role="region"
        aria-label={`Contribution heatmap for ${selected.year}`}
        tabIndex={0}
      >
        {/* A rolling 12-month window can repeat a month at both ends. */}
        <div className="contribution-months" aria-hidden="true">
          {monthsInOrder.map((month, i) => (
            <span key={`${month}-${i}`} className="month-label">{month}</span>
          ))}
        </div>
        <div className="contribution-grid" aria-hidden="true">
          {data.weeks.map((week, weekIdx) => {
            const realCells = week.map((day, dayIdx) => {
              const isBusiest =
                !!busiest &&
                day.date === busiest.date &&
                day.count === busiest.count;
              return (
                <div
                  key={`week-${weekIdx}-day-${dayIdx}`}
                  className={
                    "contribution-day contribution-level-" +
                    day.level +
                    (isBusiest ? " busiest-day" : "")
                  }
                  data-date={fmtFull(day.date)}
                  data-count={day.count}
                  style={{ animationDelay: `${weekIdx * 15}ms` }}
                />
              );
            });

            const padCount = 7 - week.length;
            const padCells = Array.from({ length: padCount }, (_, i) => (
              <div
                key={`week-${weekIdx}-pad-${i}`}
                className="contribution-day contribution-level-0"
                style={{ animationDelay: `${weekIdx * 15}ms` }}
              />
            ));

            return [...realCells, ...padCells];
          })}
        </div>
      </div>

      {/* Stats footer */}
      <div className="contribution-stats">
        <span className="contribution-total">
          <span className="contribution-total-number">
            {numberWithDelimiter(data.total)}
          </span>
          {" "}contributions {yearLabel}
        </span>
        <div className="contribution-legend">
          <span>Less</span>
          <div className="contribution-legend-box contribution-level-0" />
          <div className="contribution-legend-box contribution-level-1" />
          <div className="contribution-legend-box contribution-level-2" />
          <div className="contribution-legend-box contribution-level-3" />
          <div className="contribution-legend-box contribution-level-4" />
          <span>More</span>
        </div>
      </div>

      <details className="mt-4 text-sm" onToggle={(event) => setShowDaily(event.currentTarget.open)}>
        <summary className="w-fit cursor-pointer font-bold text-link underline underline-offset-4">
          View daily contributions
        </summary>
        {showDaily && (
          <div className="mt-3 max-h-64 overflow-auto" role="region" aria-label="Scrollable daily contributions" tabIndex={0}>
            <table className="w-full text-left">
              <caption className="sr-only">Daily contributions for {selected.year}</caption>
              <thead>
                <tr className="border-b border-brown/25">
                  <th scope="col" className="px-2 py-1">Date</th>
                  <th scope="col" className="px-2 py-1 text-right">Contributions</th>
                </tr>
              </thead>
              <tbody>
                {allDays.map((day) => (
                  <tr key={day.date} className="border-b border-brown/15">
                    <th scope="row" className="px-2 py-1 font-normal"><time dateTime={day.date}>{fmtFull(day.date)}</time></th>
                    <td className="px-2 py-1 text-right tabular-nums">{numberWithDelimiter(day.count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </details>
    </div>
  );
}
