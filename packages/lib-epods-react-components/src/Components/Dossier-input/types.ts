import { Overrides } from 'baseui/overrides';
import { BaseCustomFormProps, BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

export interface DossierOption {
  readonly id?: string | number;
  readonly label?: string;
  readonly externalLink?: String;
  [others: string]: any;
}

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Renders component in readonly state
   */
  readOnly?: boolean;
  /**
   * Renders component in error state
   */
  error?: boolean;
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * Renders component in validated state
   */
  positive?: boolean;
  /**
   * Renders component as a first user
   */
  firstUsage?: boolean;
  /**
   * Node to display when no results are found
   */
  noResultMsg?: ReactNode;
  /**
   * Input default value
   */
  initialValue?: DossierOption;
  /**
   * External link
   */
  externalLink?: string;
  /**
   * External link label
   */
  externalLinkLabel?: string;
  /**
   * Learn More link
   */
  learnMoreLink?: string;
  /**
   * Learn More link label
   */
  learnMoreLinkLabel?: string;
  /**
   * Check checkbox value when firstUsage is true
   */
  displayCheckboxValue?: boolean;
  /**
   * The list of results
   */
  searchResult: DossierOption[];
  /**
   * The list of recently opened dossiers
   *
   * If this is unspecified, it will be handled internally
   */
  recentOpenedDossiers?: DossierOption[];
  /**
   * Overrides prop for the dropdown component
   */
  overrides?: Overrides<any>;
  /**
   * Renders custom action button inside of the dropdown
   */
  customButton?: boolean;
  /**
   * The search callback.
   *
   * If this is empty, the 'searchResult' list will be filtered by the input value
   */
  onSearchTrigger?: (...args: any[]) => any;
  /**
   * The select dossier callback
   */
  onSelectDossier: (...args: any[]) => any;
  /**
   * Disable tooltip of clear input
   */
  disableClearTooltip?: boolean;
  /**
   * Callback called when firstUsage is true
   */
  onChangeDisplayCheckbox?: (event) => void;
  /**
   * Callback called when input is changed
   */
  onInputChange?: (event) => void;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = {};

type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  BaseCustomFormProps &
  Omit<Omit<Omit<Omit<Omit<React.ComponentProps<'input'>, 'size'>, 'inputMode'>, 'error'>, 'positive'>, 'ref'>; //ISharedExternalProps

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
