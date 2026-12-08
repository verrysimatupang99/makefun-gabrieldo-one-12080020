import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { formula } from './formula.ts';

export function writeEntry(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  const artifactPath = join(outputDir, 'entry.txt');
  writeFileSync(artifactPath, formula, 'utf8');
  return artifactPath;
}
