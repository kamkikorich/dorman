import { borang1ADefaultValues, type Borang1AFormValues } from './schema';

export const CESSATION_DRAFT_KEY = 'perkeso-keningau-cessation-draft-v1';
export const INCLUDE_SIP3_KEY = 'perkeso-keningau-include-sip3-v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function uppercaseDraftStrings(value: unknown, key = ''): unknown {
  if (typeof value === 'string') return key === 'signature' ? value : value.toUpperCase();
  if (!isRecord(value)) return value;
  return Object.fromEntries(Object.entries(value).map(([childKey, child]) => [childKey, uppercaseDraftStrings(child, childKey)]));
}

export function normalizeCessationDraft(value: unknown): Borang1AFormValues {
  const draft = isRecord(value) ? value : {};
  const a2 = isRecord(draft.a2) ? draft.a2 : {};
  const a3 = isRecord(draft.a3) ? draft.a3 : {};
  const cessation = isRecord(draft.cessation) ? draft.cessation : {};
  const confirmation = isRecord(draft.confirmation) ? draft.confirmation : {};

  return uppercaseDraftStrings({
    ...borang1ADefaultValues,
    ...draft,
    a2: { ...borang1ADefaultValues.a2, ...a2 },
    a3: { ...borang1ADefaultValues.a3, ...a3 },
    cessation: { ...borang1ADefaultValues.cessation, ...cessation },
    confirmation: { ...borang1ADefaultValues.confirmation, ...confirmation },
  }) as Borang1AFormValues;
}

export function loadCessationDraft(): Borang1AFormValues {
  try {
    const raw = window.localStorage.getItem(CESSATION_DRAFT_KEY);
    return raw ? normalizeCessationDraft(JSON.parse(raw)) : borang1ADefaultValues;
  } catch {
    return borang1ADefaultValues;
  }
}

export function saveCessationDraft(data: Borang1AFormValues) {
  window.localStorage.setItem(CESSATION_DRAFT_KEY, JSON.stringify(data));
}

export function loadIncludeSip3() {
  return window.localStorage.getItem(INCLUDE_SIP3_KEY) !== 'false';
}

export function saveIncludeSip3(include: boolean) {
  window.localStorage.setItem(INCLUDE_SIP3_KEY, include ? 'true' : 'false');
}
