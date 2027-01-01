# The Online Workplace

An online office where a company runs its whole working day. Staff can see who is around, knock on a colleague's door, get their work, and ask for approvals, all in one place.

I design and build it alone. This repository shows the product. The full code is private and can be viewed on request.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/office-floor-dark.png" />
  <img src="screenshots/office-floor-light.png" alt="An office floor drawn as a plan. Eight people have their own rooms, most with half-open doors, above a reception, a meeting room with four people in it, a lounge and the managing director's office." />
</picture>

## The problem

A company that works online is often spread over many tools: one for chat, one for tasks, one for attendance, one for leave. None of them shows what an office shows at a glance: who is in, who is busy, and who can be interrupted.

The Online Workplace puts the work inside a place. Each person has a room, and the door says whether you can talk to them. An open door means come in, a half-open door means knock first, and a closed door means not now. It is planned for companies with 10 to 200 staff.

## Main features

| | |
| --- | --- |
| ![The org chart, with reporting lines and a vacant seat](screenshots/org-chart.png) | ![A project board with five columns, from To do to Done](screenshots/project-board.png) |
| **Org chart.** Drag a seat to change its manager, or see the company on any past day. | **Projects.** A board, a list and a calendar, by mouse or by keyboard. |
| ![The workload of each person: open, late and blocked tasks](screenshots/workload.png) | ![The staff directory, with search and filters](screenshots/directory.png) |
| **Workload.** See who has too much to do, and give a task from there. | **Directory.** Find people by name, job, skill or topic. |
| ![A company's public page, with an illustration of its office](screenshots/public-company-page.png) | <img src="screenshots/office-floor-phone.png" width="260" alt="The office floor on a phone, in dark mode" /> |
| **Public page.** Shows only what the company and its staff have approved. | **Small screens.** Every screen is built for a phone too, in light and dark. |

There is also guided company setup, staff import from a spreadsheet, invites, roles and permissions, approvals, notifications, search from anywhere, and a record of every important change.

## How it is designed

**The look** comes from an architect's floor plan, with patterns inspired by West African adire cloth. Colour is never the only signal: doors also differ in shape, and a late task has an icon and a word.

**The code** keeps screens apart from data:

```
screen → hook → service → adapter → dummy data   (now)
                                  → server       (later)
```

- **A server can replace the dummy data** without the screens being rewritten.
- **Business rules are plain functions**, outside React, so a server and a phone app can share them.
- **Each record is defined once**, and that definition gives both the type and the check.
- **Permissions sit below the screens.** What a person may not see is not sent to the screen at all.
- **Time comes from one clock**, so tests can run on a holiday, at night or at the end of a shift.

More than 1,400 unit tests cover the rules, and browser tests run the main journeys at desktop and phone size.

## Code samples

| Sample | What it shows |
| --- | --- |
| [Clock-out check](samples/clock-out.ts) | A business rule with real edge cases: when to ask "Still working?", and what to record if nobody answers |
| [Task links](samples/task-links.ts) | Stopping two tasks from waiting for each other, directly or through others |
| [Workload marks](samples/load-marks.tsx) | A small React component that says the same thing in marks, words and numbers, with screen readers in mind |

They are here to be read, and do not run on their own.

## Technology

TypeScript, Next.js, React, Tailwind CSS, Zod, React Hook Form and TanStack Query, in a pnpm workspace. Tested with Vitest and Playwright, and checked by GitHub Actions.

## Where it stands

This is an early prototype, built frontend first.

| State | What |
| --- | --- |
| **Works now** | Company setup, staff import, invites, roles, org chart, directory, public page, approvals, notifications, tasks, projects and workload |
| **Design sample** | The office floor shown above. You can choose a room and knock, but it is not yet joined to the rest of the app |
| **Simulated** | All people and companies are invented. Changes are saved in the browser only. Log-ins, emails and colleagues' activity are pretend |
| **Planned** | Attendance and leave, chat and calls, hiring, pay, a phone app, and the server and database behind it all |

## About me

I am Onah Stephen. See my other work at [onielsteve.netlify.app](https://onielsteve.netlify.app).

© 2027 Onah Stephen. All rights reserved. Full code available to view on request.
