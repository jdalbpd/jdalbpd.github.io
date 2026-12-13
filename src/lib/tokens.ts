// Reads the real token files at build time, so the Home token panel can't drift.
import primitives from '../styles/tokens/primitives.css?raw';
import scale from '../styles/tokens/scale.css?raw';
import semantics from '../styles/tokens/semantics.css?raw';
import global from '../styles/global.css?raw';

function declarations(css: string): Map<string, string> {
  return new Map(
    [...css.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)].map(([, name, value]) => [name, value.trim()]),
  );
}

const tokens = new Map([
  ...declarations(primitives),
  ...declarations(scale),
  ...declarations(semantics),
]);

/** Follows var() references down to the raw value. */
export function tokenValue(name: string): string {
  const value = tokens.get(name);
  if (!value) throw new Error(`Unknown token: ${name}`);
  const reference = value.match(/^var\((--[\w-]+)\)$/);
  return reference ? tokenValue(reference[1]) : value;
}

/** First family of a font token in global.css, e.g. "JetBrains Mono". */
export function fontName(name: string): string {
  const value = declarations(global).get(name);
  if (!value) throw new Error(`Unknown font token: ${name}`);
  return value.split(',')[0].replace(/["']/g, '').replace(/ Variable$/, '');
}
