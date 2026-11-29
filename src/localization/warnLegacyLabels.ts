// Library builds preserve NODE_ENV for the consuming app's bundler.
declare const process: { env: { NODE_ENV?: string } } | undefined;
const warned = new Set<string>();

export function warnLegacyLabels(component: string, values: Record<string, unknown>) {
  if (!import.meta.env?.DEV && (typeof process === 'undefined' || process.env.NODE_ENV !== 'development')) return;

  for (const [prop, value] of Object.entries(values)) {
    const key = `${component}.${prop}`;
    if (value === undefined || warned.has(key)) continue;
    warned.add(key);
    // eslint-disable-next-line no-console
    console.warn(`${key} is deprecated. Use the labels prop instead.`);
  }
}
