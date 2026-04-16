import React from 'react';
import { IHandlers } from '../Header/types';

export type TSize = 'default' | 'mini' | 'compact';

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

type TProcedure = {
  color: string;
  backgroundColor: string;
  borderTopColor: string;
  borderBottomColor: string;
  borderRightColor: string;
  borderLeftColor: string;
};

type TLanguage = {
  color: string;
  backgroundColor: string;
};

export type TPhaseColors = Record<
  string,
  {
    code: string;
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
  { id: string; label: string; procedure: TProcedure; language: TLanguage }
>;

export type TPhaseTypes =
  | 'search'
  | 'examination'
  | 'opposition'
  | 'appeal'
  | 'post grant'
  | 'intake'
  | 'receiving section office'
  | 'default'
  | 'undefined';

export type TContextMenuItems = {
  label: string;
  iconBefore?: string;
  iconAfter?: string;
  disabled?: boolean;
  href?: string;
};

export type TProcedureTypes =
  | 'PCT'
  | 'EP'
  | 'NS_BO'
  | 'NS_FA'
  | 'NS_FS'
  | 'NS_GO'
  | 'NS_RO'
  | 'NS_CO'
  | 'NS_IO'
  | 'NS_MO'
  | 'NS_SN'
  | 'NS_LT'
  | 'NS_NO'
  | 'NS_TO'
  | 'NS_default';

export type TCopiedValueLocation = 'applicationNumber' | 'dossierNumber' | 'publicationNumber';

export type LanguageProps = {
  className?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
  fullname?: string;
} & Record<`data-${string}`, string | undefined>;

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
   * Defines the application phase
   */
  phase?: TPhaseTypes;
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
  applicationNumberCopyCallback?: (data: string | unknown) => void;
  /**
   * Callback called when dossier number copy is called
   * @deprecated Use `onCopyCallback` instead, which provides a unified callback for all copy actions including the copied value and location.
   */
  dossierNumberCopyCallback?: (data: string | unknown) => void;
  /**
   * Callback called when publication number copy is called
   * @deprecated Use `onCopyCallback` instead, which provides a unified callback for all copy actions including the copied value and location.
   */
  publicationNumberCopyCallback?: (data: string | unknown) => void;
  /**
   * Unified callback called when any number is copied
   */
  onCopyCallback?: (args: { value: string | unknown; location: TCopiedValueLocation }) => void;
  /**
   * Used for phase data-attributes
   */
  phaseProps?: any;
  /**
   * Used for dossier data-attributes
   */
  dossierNumberProps?: any;
  /**
   * Used for publication data-attributes
   */
  publicationNumberProps?: any;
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

type ISharedExternalProps = {};

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

export type IDummyProps = ISharedOwnProps & ISmartOwnStateToDummyProps & IHandlers & ISharedExternalProps;
