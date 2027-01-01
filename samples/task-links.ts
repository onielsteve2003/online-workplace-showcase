// © 2027 Onah Stephen. All rights reserved. A sample from a private codebase.

import type { RecordInput } from "../records";

type Linked = Pick<RecordInput<"task">, "id" | "blockedByTaskIds">;

/** Enough for any real plan, and few enough to read. */
export const MOST_BLOCKERS = 20;

/**
 * Whether a task would wait for itself if it waited for this one too, directly or through others.
 * Neither could ever begin.
 */
export function wouldWaitForItself(taskId: string, blockerId: string, tasks: readonly Linked[]) {
  const blockersOf = new Map<string, readonly string[]>(
    tasks.map(({ id, blockedByTaskIds }) => [id, blockedByTaskIds]),
  );
  const seen = new Set<string>();
  const next = [blockerId];
  for (let id = next.pop(); id !== undefined; id = next.pop()) {
    if (id === taskId) return true;
    if (seen.has(id)) continue;
    seen.add(id);
    next.push(...(blockersOf.get(id) ?? []));
  }
  return false;
}
