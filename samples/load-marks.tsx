// © 2027 Onah Stephen. All rights reserved. A sample from a private codebase.

import type { Load, TaskRow } from "@online-company/shared";
import { Ban, Clock, ListTodo } from "lucide-react";

const MOST_MARKS = 16;

/** A mark for each open task, so that a long row stands out. The numbers beside it say the same. */
export function LoadMarks({ tasks }: { tasks: TaskRow[] }) {
  const more = tasks.length - MOST_MARKS;
  return (
    <div aria-hidden="true" className="flex flex-wrap items-center gap-1 empty:hidden">
      {tasks.slice(0, MOST_MARKS).map(({ id, isLate, status }) => {
        const isBlocked = status === "blocked";
        const tone = isLate
          ? "border-danger text-danger"
          : isBlocked
            ? "border-line-strong"
            : "border-indigo bg-indigo-soft";
        return (
          <span
            key={id}
            className={`flex h-6 min-w-6 items-center justify-center gap-0.5 border-2 px-0.5 ${tone}`}
          >
            {isLate && <Clock size={14} />}
            {isBlocked && <Ban size={14} />}
          </span>
        );
      })}
      {more > 0 && <span className="text-sm text-ink-muted">+{more}</span>}
    </div>
  );
}

/** How much is open, late and blocked, in words and numbers. */
export function LoadNumbers({ load }: { load: Load }) {
  const facts = [
    { label: "Open", value: load.open, Icon: ListTodo, isBad: false },
    { label: "Late", value: load.late, Icon: Clock, isBad: load.late > 0 },
    { label: "Blocked", value: load.blocked, Icon: Ban, isBad: false },
  ];
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-1">
      {facts.map(({ label, value, Icon, isBad }) => (
        <div
          key={label}
          className={`flex items-center gap-1.5 ${isBad ? "text-danger" : value === 0 ? "text-ink-muted" : ""}`}
        >
          <Icon aria-hidden="true" size={16} className="shrink-0" />
          <dt className="text-sm">{label}</dt>
          <dd className="font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
