// © 2027 Onah Stephen. All rights reserved. A sample from a private codebase.
// Shortened: this is one part of a longer file, and its imports are in the private codebase.

type ClockEntry = RecordInput<"clockEntry">;
type ClockOutSettings = RecordInput<"company">["clockOutCheck"];

/** What a new company starts with. It can change every one of these. */
export const DEFAULT_CLOCK_OUT_CHECK: ClockOutSettings = {
  flexibleAskAfterHours: 9,
  flexibleCloseAfterHours: 10,
  askAgainAfterHours: 2,
  answerWithinHours: 2,
};

/** The shift someone clocked in for. Flexible staff have no hours. */
export interface WorkedShift {
  hours: ShiftPattern["hours"];
  date: string;
}

export interface ClockOutContext {
  /** Nothing if they are working without a shift. */
  shift: WorkedShift | null;
  settings: ClockOutSettings;
  timeZone: string;
}

const HOUR = 60 * 60_000;
const later = (time: string, hours: number) =>
  new Date(Date.parse(time) + hours * HOUR).toISOString();
const hasCome = (time: string, now: string) => Date.parse(time) <= Date.parse(now);

/** When the shift ends, unless it had already ended at clock-in or never had an end. */
function shiftEndOf({ clockIn }: ClockEntry, { shift, timeZone }: ClockOutContext) {
  if (!shift?.hours) return null;
  const { endsAt } = shiftTimes(shift.hours, shift.date, timeZone);
  return hasCome(endsAt, clockIn.at) ? null : endsAt;
}

export type ClockOutCheck =
  /** Clocked out, or too early to ask. */
  | { status: "quiet" }
  /** "Still working?" is on their screen, and the clock closes if nobody answers. */
  | { status: "asking"; askedAt: string; closesAt: string }
  /** Nobody answered. The clock-out is a stand-in until the person gives the real time. */
  | { status: "closed"; clockOutAt: string };

/**
 * Whether to ask "Still working?" now. Shift staff are asked when their shift ends, and
 * everyone else after a set number of hours. After a Yes, everyone follows the same rule.
 */
export function checkClockOut(
  entry: ClockEntry,
  context: ClockOutContext,
  now: string,
): ClockOutCheck {
  if (entry.clockOut) return { status: "quiet" };

  const { settings } = context;
  const shiftEnd = shiftEndOf(entry, context);
  const lastYes = entry.stillWorkingAt.at(-1);
  /** The last moment we know they were working, from a Yes or from the shift. */
  const lastKnownAt = lastYes ?? shiftEnd;
  const askAt = lastYes
    ? later(lastYes, settings.askAgainAfterHours)
    : (shiftEnd ?? later(entry.clockIn.at, settings.flexibleAskAfterHours));
  const closesAt = lastKnownAt
    ? later(askAt, settings.answerWithinHours)
    : later(entry.clockIn.at, settings.flexibleCloseAfterHours);

  if (!hasCome(askAt, now)) return { status: "quiet" };
  if (!hasCome(closesAt, now)) return { status: "asking", askedAt: askAt, closesAt };
  return { status: "closed", clockOutAt: lastKnownAt ?? closesAt };
}
