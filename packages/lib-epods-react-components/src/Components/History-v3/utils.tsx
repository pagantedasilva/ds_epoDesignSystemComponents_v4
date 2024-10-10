import React, { ReactNode } from 'react';
import { ApplicationNumber } from '../../Themes/themeProvider/components/applicationNumber';

export function injectData(node: ReactNode, props: any) {
  return React.Children.map(node, (child) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, props);
    }
    return child;
  });
}

export function getPhaseDetails(phase: string) {
  const phases = {
    S: {
      code: 'S',
      label: 'Search',
      backgroundColor: ApplicationNumber.phaseSearchBackgroundColor,
    },
    E: {
      code: 'E',
      label: 'Examination',
      backgroundColor: ApplicationNumber.phaseExaminationBackgroundColor,
    },
    O: {
      code: 'O',
      label: 'Opposition',
      backgroundColor: ApplicationNumber.phaseOppositionBackgroundColor,
    },
    A: {
      code: 'A',
      label: 'Appeal',
      backgroundColor: ApplicationNumber.phaseAppealBackgroundColor,
    },
    P: {
      code: 'P',
      label: 'Post grant',
      backgroundColor: ApplicationNumber.phasePostGrandBackgroundColor,
    },
    I: {
      code: 'I',
      label: 'Intake',
      backgroundColor: ApplicationNumber.phaseIntakeBackgroundColor,
    },
    R: {
      code: 'R',
      label: 'Receiving Section Office',
      backgroundColor: ApplicationNumber.phaseReceivingSectionOfficeBackgroundColor,
    },
  };

  return phases[phase];
}

export function getUserRole(variable: string) {
  switch (variable) {
    case 'FIRST_EXAMINER':
      return '1E';
    case 'SECOND_EXAMINER':
      return '2E';
    case 'CHAIRPERSON':
      return 'CH';
    case 'FORMALITIES_OFFICER':
      return 'FO';
    case 'FINANCE':
      return 'FI';
    case 'MANAGER':
    case 'LINE_MANAGER':
      return 'LM';
    case 'QUALITY_AUDITOR':
      return 'QA';
    case 'QA':
      return 'QA';
    case 'MINUTES_WRITER':
      return 'MW';
    case 'LEGAL_MEMBER':
      return 'LE';
    case 'OCFD_DIRECTOR':
      return 'OD';
    case 'OCFD_FO':
      return 'FO';
    case 'DIRECTOR':
      return 'DI';
    case 'CDR':
      return 'CDR';
    case 'ORIGINATOR':
      return 'OR';
    case 'FIRST_REVIEWER':
      return '1R';
    case 'SECOND_REVIEWER':
      return '2R';
    default:
      return 'NA';
  }
}
