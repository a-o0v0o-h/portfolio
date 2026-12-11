import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const japanese = /[぀-ヿ㐀-鿿！-～]/;
const halfWidth = /[()!?]/;

export const needsFullWidth = (text) => japanese.test(text) && halfWidth.test(text);

export const message = '日本語の文のかっこ・！・？は全角の （）！？ にしてください';

const textPatterns = {
  md: [/^.*$/g],
  yml: [/#.*$/g, /(?<=name:\s).*$/g],
};

const kindOf = (file) => (file.endsWith('.md') ? 'md' : 'yml');

const hasProblem = (line, kind) => {
  const text = line.replace(/`[^`]*`|\]\([^)]*\)|https?:\/\/[^\s)、。（）]+/g, ' ');
  return textPatterns[kind].some((pattern) => (text.match(pattern) ?? []).some(needsFullWidth));
};

const main = () => {
  const files = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '*.md', '*.yml', '*.yaml'],
    { encoding: 'utf8' },
  )
    .split('\n')
    .filter(Boolean);

  let problems = 0;
  for (const file of files) {
    const kind = kindOf(file);
    fs.readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        if (!hasProblem(line, kind)) return;
        problems += 1;
        process.stderr.write(`${file}:${i + 1}  ${message}\n  ${line.trim()}\n`);
      });
  }

  if (problems > 0) {
    process.stderr.write(`\n${problems} か所\n`);
    process.exit(1);
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
