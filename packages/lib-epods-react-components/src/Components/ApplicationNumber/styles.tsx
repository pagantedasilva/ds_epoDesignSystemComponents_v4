import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { TPhaseColors, TProcedureLanguageColors } from "./types";

export const applicationNumberStyle = {
  display: 'flex',
  flexDirection: 'column'
}

export const applicationNumberContainerStyle = {
  display: 'flex',
}

export const applicationPhaseStyle = (phase: string, theme: typeof Theme) => ({
  borderTopLeftRadius: theme.applicationNumber.phaseBorderTopLeftRadius,
  borderBottomLeftRadius: theme.applicationNumber.phaseBorderBottomLeftRadius,
  paddingTop: theme.applicationNumber.phaseTopPadding,
  paddingBottom: theme.applicationNumber.phaseBottomPadding,
  paddingLeft: theme.applicationNumber.phaseLeftPadding,
  paddingRight: theme.applicationNumber.phaseRightPadding,
  height: theme.applicationNumber.height,
  display: 'flex',
  alignItems: 'center',
  fontSize: theme.applicationNumber.fontSize,
  fontWeight: 400,
  ...getApplicationNumberPhaseColors(phase, theme),
})

export const getProcedureCode = (appNumber: string) => {
  const regexp = /(PCT|EP|FA|FS|BO|GO|RO|CO|IO|MO|SN|LT|NO|TO)/g;
  const result = appNumber.toUpperCase().match(regexp);
  return Array.isArray(result) && result.length > 0 ? result[0] : 'default';
}

export const applicationLanguageStyle = (applicationNumber: string, theme: typeof Theme) => {
  const procedureCode = getProcedureCode(applicationNumber);

  const languageStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode, theme);

  return {
    borderTopRightRadius: theme.applicationNumber.languageBorderTopRightRadius,
    borderBottomRightRadius: theme.applicationNumber.languageBorderBottomRightRadius,
    paddingTop: theme.applicationNumber.languageTopPadding,
    paddingBottom: theme.applicationNumber.languageBottomPadding,
    paddingLeft: theme.applicationNumber.languageLeftPadding,
    paddingRight: theme.applicationNumber.languageRightPadding,
    height: theme.applicationNumber.height,
    display: 'flex',
    alignItems: 'center',
    fontSize: theme.applicationNumber.fontSize,
    fontWeight: 400,

    color: languageStyle.language.color,
    backgroundColor: languageStyle.language.backgroundColor,
  }
}

export const applicationProcedureStyle = (applicationNumber: string, theme: typeof Theme, phase?: string) => {
  const procedureCode = getProcedureCode(applicationNumber);
  const procedureStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode, theme);

  const borderLeftRadius = {
    borderTopLeftRadius: !phase ? theme.applicationNumber.phaseBorderTopLeftRadius : '0px',
    borderBottomLeftRadius: !phase ? theme.applicationNumber.phaseBorderBottomLeftRadius : '0px',
  }

  return {
    paddingTop: theme.applicationNumber.procedureTopPadding,
    paddingBottom: theme.applicationNumber.procedureBottomPadding,
    paddingLeft: theme.applicationNumber.procedureLeftPadding,
    paddingRight: theme.applicationNumber.procedureRightPadding,

    borderColor: procedureStyle.procedure.borderColor,
    borderStyle: 'solid',
    borderWidth: theme.applicationNumber.procedureBorderWidth,

    height: theme.applicationNumber.height,
    display: 'flex',
    alignItems: 'center',
    fontSize: theme.applicationNumber.fontSize,
    fontWeight: 400,

    color: procedureStyle.procedure.color,
    backgroundColor: procedureStyle.procedure.backgroundColor,
    ...borderLeftRadius
  }
}

export const applicationNumberDossierLines = (applicationNumber: string, theme: typeof Theme) => {
  const procedureCode = getProcedureCode(applicationNumber);
  const procedureStyle = getApplicationNumbeProcedureAndLanguageColors(procedureCode, theme);

  return {
    position: 'relative',
    width: '0.6rem',
    height: '1.9rem',
    borderBottom: `0.25rem solid ${procedureStyle.procedure.borderColor}`,
    borderLeft: `0.25rem solid ${procedureStyle.procedure.borderColor}`,
    marginLeft: '3.2rem',
  }
};

export const applicationNumberDossierNumber = (theme: typeof Theme) => ({
  marginTop: '1rem',
  marginLeft: '0.4rem',
  fontSize: theme.applicationNumber.fontSize,
});

const getApplicationNumberPhaseColors = (phaseKey: string = 'default', theme: typeof Theme) => {
  const phase: TPhaseColors = {
    'search': {
      code: 'S',
      label: 'Search',
      color: theme.applicationNumber.phaseSearchColor,
      backgroundColor: theme.applicationNumber.phaseSearchBackgroundColor,
    },
    'examination': {
      code: 'E',
      label: 'Examination',
      color: theme.applicationNumber.phaseExaminationColor,
      backgroundColor: theme.applicationNumber.phaseExaminationBackgroundColor,
    },
    'opposition': {
      code: 'O',
      label: 'Opposition',
      color: theme.applicationNumber.phaseOppositionColor,
      backgroundColor: theme.applicationNumber.phaseOppositionBackgroundColor,
    },
    'appeal': {
      code: 'A',
      label: 'Appeal',
      color: theme.applicationNumber.phaseAppealColor,
      backgroundColor: theme.applicationNumber.phaseAppealBackgroundColor,
    },
    'post grand': {
      code: 'P',
      label: 'Post grand',
      color: theme.applicationNumber.phasePostGrandColor,
      backgroundColor: theme.applicationNumber.phasePostGrandBackgroundColor,
    },
    'default': {
      code: 'D',
      label: 'Default',
      color: theme.applicationNumber.phaseDefaultColor,
      backgroundColor: theme.applicationNumber.phaseDefaultBackgroundColor,
    },
  };
  const key = phaseKey.toLowerCase();
  const phaseColors = {
    color: phase[key].color,
    backgroundColor: phase[key].backgroundColor,
  }
  const defaultPhaseColors = {
    color: theme.applicationNumber.phaseDefaultColor,
    backgroundColor: theme.applicationNumber.phaseDefaultBackgroundColor,
  }

  return phaseColors || defaultPhaseColors;
}

const getApplicationNumbeProcedureAndLanguageColors = (procedureCode: string = 'default', theme: typeof Theme) => {
  const applicationNumberMap: TProcedureLanguageColors = {
    'PCT': {
      id: 'PCT',
      label: 'PCT',
      procedure: {
        color: theme.applicationNumber.procedurePCTColor,
        backgroundColor: theme.applicationNumber.procedurePCTBackgroundColor,
        borderColor: theme.applicationNumber.procedurePCTBorderColor,
      },
      language: {
        color: theme.applicationNumber.languagePCTColor,
        backgroundColor: theme.applicationNumber.languagePCTBackgroundColor,
      }
    },
    'EP': {
      id: 'EP',
      label: 'EP',
      procedure: {
        color: theme.applicationNumber.procedureEPColor,
        backgroundColor: theme.applicationNumber.procedureEPBackgroundColor,
        borderColor: theme.applicationNumber.procedureEPBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageEPColor,
        backgroundColor: theme.applicationNumber.languageEPBackgroundColor,
      }
    },
    'FA': {
      id: 'FA',
      label: 'National Search/FA',
      procedure: {
        color: theme.applicationNumber.procedureFAColor,
        backgroundColor: theme.applicationNumber.procedureFABackgroundColor,
        borderColor: theme.applicationNumber.procedureFABorderColor,
      },
      language: {
        color: theme.applicationNumber.languageFAColor,
        backgroundColor: theme.applicationNumber.languageFABackgroundColor,
      }
    },
    'FS': {
      id: 'FS',
      label: 'National Search/FS',
      procedure: {
        color: theme.applicationNumber.procedureFSColor,
        backgroundColor: theme.applicationNumber.procedureFSBackgroundColor,
        borderColor: theme.applicationNumber.procedureFSBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageFSColor,
        backgroundColor: theme.applicationNumber.languageFSBackgroundColor,
      }
    },
    'BO': {
      id: 'BO',
      label: 'National Search/BO',
      procedure: {
        color: theme.applicationNumber.procedureBOColor,
        backgroundColor: theme.applicationNumber.procedureBOBackgroundColor,
        borderColor: theme.applicationNumber.procedureBOBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageBOColor,
        backgroundColor: theme.applicationNumber.languageBOBackgroundColor,
      },
    },
    'GO': {
      id: 'GO',
      label: 'National Search/GO',
      procedure: {
        color: theme.applicationNumber.procedureGOColor,
        backgroundColor: theme.applicationNumber.procedureGOBackgroundColor,
        borderColor: theme.applicationNumber.procedureGOBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageGOColor,
        backgroundColor: theme.applicationNumber.languageGOBackgroundColor,
      },
    },
    'RO': {
      id: 'RO',
      label: 'National Search/RO',
      procedure: {
        color: theme.applicationNumber.procedureROColor,
        backgroundColor: theme.applicationNumber.procedureROBackgroundColor,
        borderColor: theme.applicationNumber.procedureROBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageROColor,
        backgroundColor: theme.applicationNumber.languageROBackgroundColor,
      },
    },
    'CO': {
      id: 'CD',
      label: 'National Search/CO',
      procedure: {
        color: theme.applicationNumber.procedureCDColor,
        backgroundColor: theme.applicationNumber.procedureCDBackgroundColor,
        borderColor: theme.applicationNumber.procedureCOBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageCOColor,
        backgroundColor: theme.applicationNumber.languageCOBackgroundColor,
      },
    },
    'IO': {
      id: 'IO',
      label: 'National Search/IO',
      procedure: {
        color: theme.applicationNumber.procedureIOColor,
        backgroundColor: theme.applicationNumber.procedureIOBackgroundColor,
        borderColor: theme.applicationNumber.procedureIOBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageIOColor,
        backgroundColor: theme.applicationNumber.languageIOBackgroundColor,
      },
    },
    'MO': {
      id: 'MO',
      label: 'National Search/MO',
      procedure: {
        color: theme.applicationNumber.procedureMOColor,
        backgroundColor: theme.applicationNumber.procedureMOBackgroundColor,
        borderColor: theme.applicationNumber.procedureMOBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageMOColor,
        backgroundColor: theme.applicationNumber.languageMOBackgroundColor,
      },
    },
    'SN': {
      id: 'SN',
      label: 'National Search/SN',
      procedure: {
        color: theme.applicationNumber.procedureSNColor,
        backgroundColor: theme.applicationNumber.procedureSNBackgroundColor,
        borderColor: theme.applicationNumber.procedureSNBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageSNColor,
        backgroundColor: theme.applicationNumber.languageSNBackgroundColor,
      },
    },
    'LT': {
      id: 'LT',
      label: 'National Search/LT',
      procedure: {
        color: theme.applicationNumber.procedureLTColor,
        backgroundColor: theme.applicationNumber.procedureLTBackgroundColor,
        borderColor: theme.applicationNumber.procedureLTBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageLTColor,
        backgroundColor: theme.applicationNumber.languageLTBackgroundColor,
      },
    },
    'NO': {
      id: 'NO',
      label: 'National Search/NO',
      procedure: {
        color: theme.applicationNumber.procedureNOColor,
        backgroundColor: theme.applicationNumber.procedureNOBackgroundColor,
        borderColor: theme.applicationNumber.procedureNOBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageNOColor,
        backgroundColor: theme.applicationNumber.languageNOBackgroundColor,
      },
    },
    'TO': {
      id: 'TO',
      label: 'National Search/TO',
      procedure: {
        color: theme.applicationNumber.procedureTOColor,
        backgroundColor: theme.applicationNumber.procedureTOBackgroundColor,
        borderColor: theme.applicationNumber.procedureTOBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageTOColor,
        backgroundColor: theme.applicationNumber.languageTOBackgroundColor,
      },
    },
    'default': {
      id: 'default',
      label: 'National Search/default',
      procedure: {
        color: theme.applicationNumber.procedureDefaultColor,
        backgroundColor: theme.applicationNumber.procedureDefaultBackgroundColor,
        borderColor: theme.applicationNumber.procedureDefaultBorderColor,
      },
      language: {
        color: theme.applicationNumber.languageDefaultColor,
        backgroundColor: theme.applicationNumber.languageDefaultBackgroundColor,
      },
    }
  };

  return applicationNumberMap[procedureCode];
}
