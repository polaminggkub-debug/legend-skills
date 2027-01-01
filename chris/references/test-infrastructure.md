# Test infrastructure

## Determinism

Control clocks, randomness, IDs, locale, timezone, seeds, fixtures, and cleanup.
Give each test isolated data. Avoid order dependencies and shared mutable state.
Use local/ephemeral dependencies where practical; keep secrets out of output.

## Dates in tests

A fixed date that the code compares with the real clock is a time bomb: the test
passes today and fails when the date comes. Moving it to a later fixed date only
postpones the failure.

| What the test needs | Use |
|---|---|
| Any future or past day | Today plus or minus N days |
| A weekday or a month end | A date chosen by rule from today: the next Monday at least N weeks ahead, the next year with the same calendar |
| An exact calendar case (leap day, midnight, year change) | A clock the test controls: fake timers, or the time passed in as a parameter |
| A fixed date the code never compares with the real clock | Keep it |

- Do not use plain "today + N" for a rule about weekdays, holidays, or month
  ends: the test then passes on some days and fails on others.
- Do not mix two clocks in one test. If the code stores the real time and the
  test passes a simulated one, set the stored value too. Put the simulated dates
  ahead of the real time only when the case does not need a past date: a late or
  expired case moved ahead no longer tests being late or expired.
- Calculate the expected date independently, not with the function under test.
- Databases: faking `now()` through `search_path` misses each function whose own
  `search_path` leaves out the fake. Replacing a shared function in a test can collide with
  tests that run at the same time. Prefer dates worked out from `now()`.
- Proof: run the test with the clock moved, before and after the repair. Move only
  the clock of a private process or container. Print the clock in the evidence:
  without that line a green run proves nothing. Cover the day it breaks, a month
  end, and a later year.
- Found one? Search for its siblings. One date break is rarely alone.

## Boundary and UI tests

Use contract tests at service boundaries. Keep E2E to critical user journeys
and assert meaningful values, not visibility alone. Write browser tests per
[Playwright](playwright.md).

## CI, coverage, and performance

Use project-documented commands and reproduce CI locally when possible. Record
wall-clock and flaky outcomes; make a slow suite faster per
[Test speed](test-speed.md). Treat coverage percentages as a navigation signal,
not proof; map uncovered important behavior instead. Performance tests need a
stable environment, defined workload, warmup policy, baseline, threshold, and
actionable failure output.

## External state isolation

Browser/worker fixtures isolate browser state, not databases, APIs, files, ports,
or queues. Give each mutating run/worker a unique namespace (`runId + workerId`)
and clean up only that namespace. Never share fixed mutable fixtures or
reset/seed a shared database from parallel workers.

Keep read-only tests parallel and stateful lifecycle tests serial unless every
worker has an isolated database/schema/stack. If a test passes alone but fails
together, reproduce isolated -> serial -> parallel and classify isolation before
touching product code. Preserve the signal rather than adding retries, sleeps,
skips, or weaker assertions.

## Release selections

Run the repository's affected tests and fixed critical gate in its documented
order. Keep critical selections explicit and small; do not replace an allowlist
with a broad project or suite selector. Apply the Full E2E authorization policy
in [Chris](../SKILL.md#release-test-decisions). Record a new successful full-suite
result only after that authorized suite succeeds.

For commands, required gates, path filters, skipped jobs, or policy changes,
read [Guardrails and CI](guardrails-and-ci.md).
