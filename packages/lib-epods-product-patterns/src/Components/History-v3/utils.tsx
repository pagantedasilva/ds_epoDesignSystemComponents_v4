import React, { ReactNode } from 'react';
import { ApplicationNumberThemes } from '@epo/epods-react-components/lib/Components/Application-number/themes';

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
      backgroundColor: ApplicationNumberThemes.phaseSearchBackgroundColor,
    },
    E: {
      code: 'E',
      label: 'Examination',
      backgroundColor: ApplicationNumberThemes.phaseExaminationBackgroundColor,
    },
    O: {
      code: 'O',
      label: 'Opposition',
      backgroundColor: ApplicationNumberThemes.phaseOppositionBackgroundColor,
    },
    A: {
      code: 'A',
      label: 'Appeal',
      backgroundColor: ApplicationNumberThemes.phaseAppealBackgroundColor,
    },
    P: {
      code: 'P',
      label: 'Post grant',
      backgroundColor: ApplicationNumberThemes.phasePostGrandBackgroundColor,
    },
    I: {
      code: 'I',
      label: 'Intake',
      backgroundColor: ApplicationNumberThemes.phaseIntakeBackgroundColor,
    },
    R: {
      code: 'R',
      label: 'Receiving Section Office',
      backgroundColor: ApplicationNumberThemes.phaseReceivingSectionOfficeBackgroundColor,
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
    case 'SECA_EXPERT':
      return 'SC';
    default:
      return 'NA';
  }
}
