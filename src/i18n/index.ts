import type { Dict, Lang } from './types';
import { en } from './en';
import { zh } from './zh';
import { id } from './id';
import { th } from './th';
import { vi } from './vi';
import { fil } from './fil';

export const DICTS: Record<Lang, Dict> = { en, zh, id, th, vi, fil };

export function t(lang: Lang): Dict {
  return DICTS[lang];
}
