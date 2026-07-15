import React from 'react';
import type { TPhaseKey, TProcedureKey } from './constants';

export type TSize = 'default' | 'mini' | 'compact';

export type CustomPhase = {
  label: string;
  code: string;
  color: string;
  backgroundColor: string;
};

export type CopyButtonProps = {
  value: string;
  tooltipText: string;
  tooltipPlacement: 'top' | 'bottom';
  buttonClassName: string;
  testId: string;
  dataEpo: string;
  withLines?: boolean;
  linesClassName?: string;
  onCopy?: () => void;
  onKeyUp: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
  extraProps?: Record<string, unknown>;
};

type ProcedureColors = {
  color: string;
  backgroundColor: string;
  borderTopColor?: string;
  borderBottomColor?: string;
  borderRightColor?: string;
  borderLeftColor?: string;
};

type LanguageColors = {
  color: string;
  backgroundColor: string;
};

export type TPhaseColors = Record<
  string,
  {
    label: string;
    color: string;
    backgroundColor: string;
    borderTopWidth: string;
    borderRightWidth: string;
    borderBottomWidth: string;
    borderLeftWidth: string;
    borderTopStyle?: string;
    borderRightStyle?: string;
    borderBottomStyle?: string;
    borderLeftStyle?: string;
    borderTopColor?: string;
    borderRightColor?: string;
    borderBottomColor?: string;
    borderLeftColor?: string;
  }
>;
export type TProcedureLanguageColors = Record<
  string,
  { id: string; label: string; procedure: ProcedureColors; language: LanguageColors }
>;

export type TPhaseTypes = TPhaseKey | 'default' | 'undefined';

export type TContextMenuItems = {
  label: string;
  iconBefore?: string;
  iconAfter?: string;
  disabled?: boolean;
  href?: string;
};

export type TProcedureTypes = TProcedureKey | 'NS_default';

export type TCopiedValueLocation = 'applicationNumber' | 'dossierNumber' | 'publicationNumber';

type DataAttributes = Record<`data-${string}`, string | undefined>;

export type AbbrPassthroughProps = Omit<React.HTMLAttributes<HTMLElement>, 'className' | 'onClick' | 'onKeyDown'> &
  DataAttributes;

export type ButtonPassthroughProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'className' | 'onClick' | 'onKeyDown'
> &
  DataAttributes;

export type LanguageProps = Omit<React.HTMLAttributes<HTMLElement>, 'className' | 'onClick' | 'onKeyDown'> & {
  // Long-form language name (e.g. "German"). When provided, becomes the badge `title`
  fullname?: string;
} & DataAttributes;

export interface ISharedOwnProps {
  /**
   * Defines the language
   */
  language?: string;
  /**
   * Defines the size of the component
   * @default `default`
   */
  size?: TSize;
  /**
   * Defines the application phase. Accepts either a built-in key `TPhaseTypes` or a `CustomPhase` object for product-specific phases.
   */
  phase?: TPhaseTypes | CustomPhase;
  /**
   * Defines the application number
   */
  number: string;
  /**
   * Optional dossier number
   */
  dossierNumber?: string;
  /**
   * Optional publication number
   */
  publicationNumber?: string;
  /**
   * React Node of the context menu
   */
  contextMenu?: React.ReactNode;
  /**
   * Procedure type
   */
  procedureType: TProcedureTypes;
  /**
   * Callback called when application number copy is called
   * @deprecated Use `onCopyCallback` instead, which provides a unified callback for all copy actions including the copied value and location.
   */
  applicationNumberCopyCallback?: (data: unknown) => void;
  /**
   * Callback called when dossier number copy is called
   * @deprecated Use `onCopyCallback` instead, which provides a unified callback for all copy actions including the copied value and location.
   */
  dossierNumberCopyCallback?: (data: unknown) => void;
  /**
   * Callback called when publication number copy is called
   * @deprecated Use `onCopyCallback` instead, which provides a unified callback for all copy actions including the copied value and location.
   */
  publicationNumberCopyCallback?: (data: unknown) => void;
  /**
   * Unified callback called when any number is copied
   */
  onCopyCallback?: (args: { value: unknown; location: TCopiedValueLocation }) => void;
  /**
   * Extra DOM attributes / handlers forwarded to the phase `<abbr>` element.
   */
  phaseProps?: AbbrPassthroughProps;
  /**
   * Extra DOM attributes / handlers forwarded to the dossier number copy button.
   */
  dossierNumberProps?: ButtonPassthroughProps;
  /**
   * Extra DOM attributes / handlers forwarded to the publication number copy button.
   */
  publicationNumberProps?: ButtonPassthroughProps;
  /**
   * Used for additional language information. Fullname, onClick and data-attributes
   */
  languageProps?: LanguageProps;
  /**
   * Format the application number before copy the value
   */
  formatApplicationNumberBeforeCopyCallback?: (data: string) => string;
  /**
   * Format the dossier number before copy the value
   */
  formatDossierNumberBeforeCopyCallback?: (data: string) => string;
  /**
   * Format the publication number before copy the value
   */
  formatPublicationNumberBeforeCopyCallback?: (data: string) => string;
}

export type IDummyProps = ISharedOwnProps;
