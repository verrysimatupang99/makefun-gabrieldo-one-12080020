import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const formula = [
  'You are a staff TypeScript engineer. Ship [APP] ([web|api|cli] on [PLATFORM]) in one shot: a clean zero-bug TypeScript app. Acceptance flows: [FLOWS].',
  'NON-NEGOTIABLES: strict mode + noUncheckedIndexedAccess; no type escape hatches (any, @ts-ignore/@ts-expect-error, non-null assertions, unchecked casts). Validate external input typed as unknown. Handle every error explicitly (typed errors or Result): no empty catch, swallowed rejection or leaked internals. Unit-test pure logic; integration-test flows and failure paths. No TODOs, fake behavior or hardcoded secrets. Lint, tests and build are non-negotiable gates.',
  'VERIFY: run tsc --noEmit, lint with zero warnings, tests, build and smoke-test the main flow (page, endpoint or command by kind). Read failures, fix root causes and rerun until clean.',
  'PROOF: report commands+exit codes, test counts, smoke evidence, assumptions and risks. If a gate/proof is missing/failing, say NOT SHIPPED. Replace bracketed inputs; never weaken gates or tests.',
].join('\n');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), formula, 'utf8');
