type Phase = {
  code: string;
  label: string;
};
type Procedure = {
  label: string;
  code: string;
};

export const PHASES = {
  search: { code: 'S', label: 'Search' },
  examination: { code: 'E', label: 'Examination' },
  opposition: { code: 'O', label: 'Opposition' },
  appeal: { code: 'A', label: 'Appeal' },
  'post grant': { code: 'P', label: 'Post grant' },
  intake: { code: 'I', label: 'Intake' },
  'receiving section office': { code: 'R', label: 'Receiving Section Office' },
} as const satisfies Record<string, Phase>;

export const PROCEDURES = {
  PCT: { label: 'PCT', code: 'PCT' },
  EP: { label: 'EP', code: 'EP' },
  NS_BO: { label: 'BO', code: 'BO' },
  NS_FA: { label: 'FA', code: 'FA' },
  NS_FS: { label: 'FS', code: 'FS' },
  NS_GO: { label: 'GO', code: 'GO' },
  NS_RO: { label: 'RO', code: 'RO' },
  NS_CO: { label: 'CO', code: 'CO' },
  NS_IO: { label: 'IO', code: 'IO' },
  NS_MO: { label: 'MO', code: 'MO' },
  NS_SN: { label: 'SN', code: 'SN' },
  NS_LT: { label: 'LT', code: 'LT' },
  NS_NO: { label: 'NO', code: 'NO' },
  NS_TO: { label: 'TO', code: 'TO' },
  NS_DEFAULT: { label: 'BO', code: 'DEFAULT' },
} as const satisfies Record<string, Procedure>;

export type TPhaseKey = keyof typeof PHASES;
export type TPhaseCode = (typeof PHASES)[TPhaseKey]['code'];

export type TProcedureKey = keyof typeof PROCEDURES;

/** Character rendered for any phase value that is not a recognised key. */
export const FALLBACK_PHASE_CODE = 'D';
/** Default procedure key used when an unknown procedure is supplied. */
export const FALLBACK_PROCEDURE_KEY: TProcedureKey = 'NS_DEFAULT';
