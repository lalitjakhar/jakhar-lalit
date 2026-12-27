import type { CaseStudy } from "@/data/cases";

const START = 2024;
const YEARS = [2024, 2025, 2026];
const MONTHS = YEARS.length * 12;

function monthIndex([year, month]: [number, number]): number {
  return (year - START) * 12 + month - 1;
}

/** The project's dates on a ruler that is the same for every project. */
export default function Scale({ study }: { study: CaseStudy }) {
  const from = monthIndex(study.from);
  const to = study.to ? monthIndex(study.to) + 1 : MONTHS;

  return (
    <div className="scale" aria-hidden="true">
      <div className="scale__ruler">
        <span
          className="scale__run"
          style={{
            left: `${(from / MONTHS) * 100}%`,
            width: `${((to - from) / MONTHS) * 100}%`,
          }}
        />
      </div>
      <div className="scale__years">
        {YEARS.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
    </div>
  );
}
