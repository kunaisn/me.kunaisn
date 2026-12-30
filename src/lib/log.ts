import { getCollection, type CollectionEntry } from 'astro:content';

export type LogEntry = CollectionEntry<'log'>;

const sources: Record<string, string> = {
  'qiita.com': 'Qiita',
  'note.intimatemerger.com': 'note',
  'link.springer.com': 'Springer',
  'ipsj.or.jp': 'IPSJ',
  'takushoku-u.ac.jp': '大学のニュース',
};

export async function getLog(): Promise<LogEntry[]> {
  const entries = await getCollection('log', ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function isArticle(entry: LogEntry): boolean {
  return !entry.data.url && Boolean(entry.body?.trim());
}

export function linkOf(entry: LogEntry): { href: string; label: string } | undefined {
  const { url } = entry.data;
  if (url) return { href: url, label: `${sourceName(url)} ↗` };
  if (isArticle(entry)) return { href: `/log/${entry.id}/`, label: '記事 →' };
}

function sourceName(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, '');
  return sources[host] ?? host;
}

export function formatDate(entry: LogEntry): string {
  const d = entry.data.date;
  return `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月`;
}
