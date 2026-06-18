import { CustomPhase, TPhaseColors, TProcedureLanguageColors, TSize } from './types';
import { focusRing } from '../../Themes/base/focusRing';
import { borderColor } from '../../Utilities/utils/Theming';
import { ApplicationNumberThemes } from './themes';
import { StyleObject } from 'styletron-react';
import { PHASES } from './constants';
import { isCustomPhase, isPhaseValid } from './utils';

export const getPhaseLabel = (phase: string | CustomPhase): string => {
  if (isCustomPhase(phase)) return phase.label;
  if (isPhaseValid(phase)) return getPhaseDetails(phase).label;
  return '';
};

export const getPhaseStyle = (phase: string | CustomPhase, size: TSize): StyleObject => {
  const effective: string | CustomPhase = isCustomPhase(phase) || isPhaseValid(phase) ? phase : 'default';
  return applicationPhaseStyle(effective, size);
};

export const applicationPhaseStyle = (phase: string | CustomPhase, size: TSize): StyleObject => {
  // `label` is metadata, not a CSS rule — strip it before spreading the rest into the style block.
  const { label: _label, ...rest } = getPhaseDetails(phase);

  const phasePadding = ApplicationNumberThemes.procedurePadding(size);
  const fontSize = ApplicationNumberThemes.fontSize(size);
  const lineHeight = ApplicationNumberThemes.lineHeight(size);

  return {
    display: 'flex',
    alignItems: 'center',
    fontWeight: 'normal',
    borderTopLeftRadius: 'var(--epods--border-radius)',
    borderBottomLeftRadius: 'var(--epods--border-radius)',
    ...phasePadding,
    ...fontSize,
    ...lineHeight,
    fontFamily: 'var(--epods--font-base)',
    ...rest,
    textDecoration: 'none',
    borderTopWidth: '0px',
    borderRightWidth: '0px',
    borderBottomWidth: '0px',
    borderLeftWidth: '0px',
    borderTopStyle: 'none',
    borderRightStyle: 'none',
    borderBottomStyle: 'none',
    borderLeftStyle: 'none',
  };
};

export const applicationLanguageStyle = (procedureCode: string, size: TSize): StyleObject => {
  const languageStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode);

  const languagePadding = ApplicationNumberThemes.languagePadding(size);
  const fontSize = ApplicationNumberThemes.fontSize(size);
  const lineHeight = ApplicationNumberThemes.lineHeight(size);

  return {
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    fontWeight: 'normal',
    borderTopRightRadius: 'var(--epods--border-radius)',
    borderBottomRightRadius: 'var(--epods--border-radius)',
    ...languagePadding,
    ...fontSize,
    ...lineHeight,
    fontFamily: 'var(--epods--font-base)',
    color: languageStyle.language.color,
    backgroundColor: languageStyle.language.backgroundColor,
    textDecoration: 'none',
  };
};

export const applicationProcedureStyle = (
  procedureCode: string,
  size: TSize,
  isPhaseDisplayed?: boolean,
  language?: string
): StyleObject => {
  const procedureStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode);

  const borderRadius: StyleObject = {
    borderTopLeftRadius: isPhaseDisplayed ? 0 : ApplicationNumberThemes.phaseBorderTopLeftRadius,
    borderBottomLeftRadius: isPhaseDisplayed ? 0 : ApplicationNumberThemes.phaseBorderBottomLeftRadius,
    borderTopRightRadius: language ? 0 : ApplicationNumberThemes.languageBorderTopRightRadius,
    borderBottomRightRadius: language ? 0 : ApplicationNumberThemes.languageBorderBottomRightRadius,
  };
  const procedurePadding = ApplicationNumberThemes.procedurePadding(size);
  const fontSize = ApplicationNumberThemes.fontSize(size);
  const lineHeight = ApplicationNumberThemes.lineHeight(size);

  return {
    display: 'flex',
    alignItems: 'center',
    fontWeight: 'normal',
    ...procedurePadding,
    ...fontSize,
    ...lineHeight,
    fontFamily: 'var(--epods--font-base)',

    color: procedureStyle.procedure.color,
    backgroundColor: procedureStyle.procedure.backgroundColor,
    borderWidth: 'var(--epods--border-width)',
    borderStyle: 'solid',
    borderBottomColor: procedureStyle.procedure.borderBottomColor,
    borderTopColor: procedureStyle.procedure.borderTopColor,
    borderLeftColor: procedureStyle.procedure.borderLeftColor,
    borderRightColor: procedureStyle.procedure.borderRightColor,
    ...borderRadius,
    ':focus': focusRing,
  };
};

export const applicationNumberDossierLines = (procedureCode: string): StyleObject => {
  const procedureStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode);

  return {
    position: 'relative',
    width: '6px',
    height: '17px',
    borderBottomWidth: '2px',
    borderBottomStyle: 'solid',
    borderBottomColor: procedureStyle.procedure.borderBottomColor,
    borderLeftWidth: '2px',
    borderLeftStyle: 'solid',
    borderLeftColor: procedureStyle.procedure.borderLeftColor,
    marginLeft: '32px',
  };
};

export const applicationNumberDossierNumber = (size: TSize): StyleObject => {
  const fontSize = ApplicationNumberThemes.fontSize(size);
  const lineHeight = ApplicationNumberThemes.lineHeight(size);

  return {
    marginTop: '2px',
    marginLeft: '2px',
    paddingLeft: '2px',
    ...fontSize,
    ...lineHeight,
    fontFamily: 'var(--epods--font-base)',

    border: 'none',
    backgroundColor: 'transparent',
    color: 'var(--epods--color-text-primary)',
  };
};

export const applicationNumberPublicationNumber = (size: TSize): StyleObject => {
  const fontSize = ApplicationNumberThemes.fontSize(size);
  const lineHeight = ApplicationNumberThemes.lineHeight(size);

  return {
    marginTop: '2px',
    marginLeft: '2px',
    paddingLeft: '2px',
    ...fontSize,
    ...lineHeight,
    fontFamily: 'var(--epods--font-base)',

    border: 'none',
    backgroundColor: 'transparent',
    color: 'var(--epods--color-text-primary)',
  };
};

const noneBorders = {
  borderTopWidth: '0px',
  borderRightWidth: '0px',
  borderBottomWidth: '0px',
  borderLeftWidth: '0px',
  borderTopStyle: 'none',
  borderRightStyle: 'none',
  borderBottomStyle: 'none',
  borderLeftStyle: 'none',
  borderTopColor: 'transparent',
  borderRightColor: 'transparent',
  borderBottomColor: 'transparent',
  borderLeftColor: 'transparent',
};

const cssDefaultPhaseStyling = () => ({
  label: '',
  color: 'var(--epods--color-bg)',
  backgroundColor: 'var(--epods--color-bg)',
  borderTopWidth: '1px',
  borderRightWidth: '0px',
  borderBottomWidth: '1px',
  borderLeftWidth: '1px',
  borderTopStyle: 'solid',
  borderRightStyle: 'none',
  borderBottomStyle: 'solid',
  borderLeftStyle: 'solid',
  borderTopColor: 'var(--epods--color-text-primary)',
  borderRightColor: 'transparent',
  borderBottomColor: 'var(--epods--color-text-primary)',
  borderLeftColor: 'var(--epods--color-text-primary)',
});

export const cssApplicationNumberContainer = (): StyleObject => ({
  borderTopWidth: '0px',
  borderRightWidth: '0px',
  borderBottomWidth: '0px',
  borderLeftWidth: '0px',
  borderTopStyle: 'solid',
  borderRightStyle: 'solid',
  borderBottomStyle: 'solid',
  borderLeftStyle: 'solid',
  borderTopColor: 'var(--epods--color-grey-0)',
  borderRightColor: 'var(--epods--color-grey-0)',
  borderBottomColor: 'var(--epods--color-grey-0)',
  borderLeftColor: 'var(--epods--color-grey-0)',
  backgroundColor: 'var(--epods--color-grey-0)',
  display: 'flex',
  borderRadius: 'var(--epods--border-radius)',
});

/**
 * Visual style map for built-in phases. Keyed by the same keys as `PHASES` (in `constants.ts`),
 * which guarantees label / code stay in sync with the visual definition.
 */
const PHASE_VISUALS = {
  search: {
    color: ApplicationNumberThemes.phaseSearchColor,
    backgroundColor: ApplicationNumberThemes.phaseSearchBackgroundColor,
    ...noneBorders,
  },
  examination: {
    color: ApplicationNumberThemes.phaseExaminationColor,
    backgroundColor: ApplicationNumberThemes.phaseExaminationBackgroundColor,
    ...noneBorders,
  },
  opposition: {
    color: ApplicationNumberThemes.phaseOppositionColor,
    backgroundColor: ApplicationNumberThemes.phaseOppositionBackgroundColor,
    ...noneBorders,
  },
  appeal: {
    color: ApplicationNumberThemes.phaseAppealColor,
    backgroundColor: ApplicationNumberThemes.phaseAppealBackgroundColor,
    ...noneBorders,
  },
  'post grant': {
    color: ApplicationNumberThemes.phasePostGrandColor,
    backgroundColor: ApplicationNumberThemes.phasePostGrandBackgroundColor,
    ...noneBorders,
  },
  intake: {
    color: ApplicationNumberThemes.phaseIntakeColor,
    backgroundColor: ApplicationNumberThemes.phaseIntakeBackgroundColor,
    ...noneBorders,
  },
  'receiving section office': {
    color: ApplicationNumberThemes.phaseReceivingSectionOfficeColor,
    backgroundColor: ApplicationNumberThemes.phaseReceivingSectionOfficeBackgroundColor,
    ...noneBorders,
  },
} as const;

export const getPhaseDetails = (phaseKey: string | CustomPhase = 'default') => {
  if (isCustomPhase(phaseKey)) {
    return {
      label: phaseKey.label,
      color: phaseKey.color,
      backgroundColor: phaseKey.backgroundColor,
      ...noneBorders,
    };
  }

  const key = phaseKey.toLowerCase();
  const phase: TPhaseColors = {
    ...Object.fromEntries(
      Object.entries(PHASES).map(([phaseName, { label }]) => [
        phaseName,
        { label, ...PHASE_VISUALS[phaseName as keyof typeof PHASE_VISUALS] },
      ])
    ),
    default: cssDefaultPhaseStyling(),
  };

  const entry = phase[key] ?? cssDefaultPhaseStyling();

  return {
    label: entry.label,
    color: entry.color,
    backgroundColor: entry.backgroundColor,
    borderTopWidth: entry.borderTopWidth,
    borderRightWidth: entry.borderRightWidth,
    borderBottomWidth: entry.borderBottomWidth,
    borderLeftWidth: entry.borderLeftWidth,
    borderTopStyle: entry.borderTopStyle,
    borderRightStyle: entry.borderRightStyle,
    borderBottomStyle: entry.borderBottomStyle,
    borderLeftStyle: entry.borderLeftStyle,
    borderTopColor: entry.borderTopColor,
    borderRightColor: entry.borderRightColor,
    borderBottomColor: entry.borderBottomColor,
    borderLeftColor: entry.borderLeftColor,
  };
};

const getApplicationNumbeProcedureAndLanguageColors = (procedureCode: string = 'DEFAULT') => {
  const applicationNumberMap: TProcedureLanguageColors = {
    PCT: {
      id: 'PCT',
      label: 'PCT',
      procedure: {
        color: ApplicationNumberThemes.procedurePCTColor,
        backgroundColor: ApplicationNumberThemes.procedurePCTBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedurePCTBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languagePCTColor,
        backgroundColor: ApplicationNumberThemes.languagePCTBackgroundColor,
      },
    },
    EP: {
      id: 'EP',
      label: 'EP',
      procedure: {
        color: ApplicationNumberThemes.procedureEPColor,
        backgroundColor: ApplicationNumberThemes.procedureEPBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureEPBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageEPColor,
        backgroundColor: ApplicationNumberThemes.languageEPBackgroundColor,
      },
    },
    FA: {
      id: 'FA',
      label: 'National Search/FA',
      procedure: {
        color: ApplicationNumberThemes.procedureFAColor,
        backgroundColor: ApplicationNumberThemes.procedureFABackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureFABorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageFAColor,
        backgroundColor: ApplicationNumberThemes.languageFABackgroundColor,
      },
    },
    FS: {
      id: 'FS',
      label: 'National Search/FS',
      procedure: {
        color: ApplicationNumberThemes.procedureFSColor,
        backgroundColor: ApplicationNumberThemes.procedureFSBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureFSBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageFSColor,
        backgroundColor: ApplicationNumberThemes.languageFSBackgroundColor,
      },
    },
    BO: {
      id: 'BO',
      label: 'National Search/BO',
      procedure: {
        color: ApplicationNumberThemes.procedureBOColor,
        backgroundColor: ApplicationNumberThemes.procedureBOBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureBOBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageBOColor,
        backgroundColor: ApplicationNumberThemes.languageBOBackgroundColor,
      },
    },
    GO: {
      id: 'GO',
      label: 'National Search/GO',
      procedure: {
        color: ApplicationNumberThemes.procedureGOColor,
        backgroundColor: ApplicationNumberThemes.procedureGOBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureGOBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageGOColor,
        backgroundColor: ApplicationNumberThemes.languageGOBackgroundColor,
      },
    },
    RO: {
      id: 'RO',
      label: 'National Search/RO',
      procedure: {
        color: ApplicationNumberThemes.procedureROColor,
        backgroundColor: ApplicationNumberThemes.procedureROBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureROBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageROColor,
        backgroundColor: ApplicationNumberThemes.languageROBackgroundColor,
      },
    },
    CO: {
      id: 'CD',
      label: 'National Search/CO',
      procedure: {
        color: ApplicationNumberThemes.procedureCOColor,
        backgroundColor: ApplicationNumberThemes.procedureCOBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureCOBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageCOColor,
        backgroundColor: ApplicationNumberThemes.languageCOBackgroundColor,
      },
    },
    IO: {
      id: 'IO',
      label: 'National Search/IO',
      procedure: {
        color: ApplicationNumberThemes.procedureIOColor,
        backgroundColor: ApplicationNumberThemes.procedureIOBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureIOBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageIOColor,
        backgroundColor: ApplicationNumberThemes.languageIOBackgroundColor,
      },
    },
    MO: {
      id: 'MO',
      label: 'National Search/MO',
      procedure: {
        color: ApplicationNumberThemes.procedureMOColor,
        backgroundColor: ApplicationNumberThemes.procedureMOBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureMOBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageMOColor,
        backgroundColor: ApplicationNumberThemes.languageMOBackgroundColor,
      },
    },
    SN: {
      id: 'SN',
      label: 'National Search/SN',
      procedure: {
        color: ApplicationNumberThemes.procedureSNColor,
        backgroundColor: ApplicationNumberThemes.procedureSNBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureSNBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageSNColor,
        backgroundColor: ApplicationNumberThemes.languageSNBackgroundColor,
      },
    },
    LT: {
      id: 'LT',
      label: 'National Search/LT',
      procedure: {
        color: ApplicationNumberThemes.procedureLTColor,
        backgroundColor: ApplicationNumberThemes.procedureLTBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureLTBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageLTColor,
        backgroundColor: ApplicationNumberThemes.languageLTBackgroundColor,
      },
    },
    NO: {
      id: 'NO',
      label: 'National Search/NO',
      procedure: {
        color: ApplicationNumberThemes.procedureNOColor,
        backgroundColor: ApplicationNumberThemes.procedureNOBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureNOBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageNOColor,
        backgroundColor: ApplicationNumberThemes.languageNOBackgroundColor,
      },
    },
    TO: {
      id: 'TO',
      label: 'National Search/TO',
      procedure: {
        color: ApplicationNumberThemes.procedureTOColor,
        backgroundColor: ApplicationNumberThemes.procedureTOBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureTOBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageTOColor,
        backgroundColor: ApplicationNumberThemes.languageTOBackgroundColor,
      },
    },
    DEFAULT: {
      id: 'default',
      label: 'National Search/default',
      procedure: {
        color: ApplicationNumberThemes.procedureDefaultColor,
        backgroundColor: ApplicationNumberThemes.procedureDefaultBackgroundColor,
        ...borderColor(ApplicationNumberThemes.procedureDefaultBorderColor),
      },
      language: {
        color: ApplicationNumberThemes.languageDefaultColor,
        backgroundColor: ApplicationNumberThemes.languageDefaultBackgroundColor,
      },
    },
  };

  return applicationNumberMap[procedureCode];
};
