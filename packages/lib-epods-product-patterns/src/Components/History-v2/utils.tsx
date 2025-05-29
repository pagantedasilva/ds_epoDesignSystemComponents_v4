import React, { ReactNode } from 'react';

export function injectData(node: ReactNode, props: any) {
  return React.Children.map(node, (child) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, props);
    }
    return child;
  });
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
