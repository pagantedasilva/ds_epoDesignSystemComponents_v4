import { PHASES, PROCEDURES, FALLBACK_PHASE_CODE, TPhaseKey, TProcedureKey } from './constants';
import type { CustomPhase } from './types';

export const validPhases: readonly TPhaseKey[] = Object.keys(PHASES) as TPhaseKey[];

export const validProcedureTypes: readonly TProcedureKey[] = Object.keys(PROCEDURES) as TProcedureKey[];

export const procedureTypes: Record<string, { label: string; code: string }> = PROCEDURES;

const isNonNullObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const CUSTOM_PHASE_FIELDS: (keyof CustomPhase)[] = ['label', 'code', 'color', 'backgroundColor'];

const hasRequiredStringFields = (obj: Record<string, unknown>): boolean =>
  CUSTOM_PHASE_FIELDS.every((key) => typeof obj[key] === 'string');

export const isCustomPhase = (phase: unknown): phase is CustomPhase =>
  isNonNullObject(phase) && hasRequiredStringFields(phase);

export const isPhaseValid = (phase: string): phase is TPhaseKey => (validPhases as readonly string[]).includes(phase);

export const phaseChar = (phase: string | CustomPhase): string => {
  if (isCustomPhase(phase)) return phase.code.slice(0, 2);
  return isPhaseValid(phase) ? PHASES[phase].code : FALLBACK_PHASE_CODE;
};

export const shouldDisplayPhase = (phase: string | CustomPhase | undefined): boolean => {
  if (isCustomPhase(phase)) return true;
  if (typeof phase !== 'string') return false;
  return !!phase && phase !== 'undefined' && phase !== 'default';
};
