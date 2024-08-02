import * as React from 'react';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps extends Partial<DefaultProps> {
  // Custom props shared between smart and dummy
  /**
   * Class assigned to the root container
   */
  containerClassName?: string;
  containerStyle?: any;
  /**
   * Class assigned to the parent of the items
   */
  parentClassName?: string;
  parentStyle?: any;
  /**
   * Class assigned to the item
   */
  itemClassName?: string;
  /**
   * Style object assigned to the parent container
   */
  style?: React.CSSProperties;
  /**
   * All the child components wrapped by the container
   */
  children: Array<React.ReactNode | React.ReactElement>;
  /**
   * The dropdown handle
   */
  dropdown: (dropdownProps: {
    dropdownItems: Array<React.ReactElement>;
    buttonProps: UseToggleButtonReturn;
    isOpen: boolean;
  }) => React.ReactNode;
}

export interface DefaultProps {
  /**
   * The padding for each item
   */
  itemPadding: string | number;
  /**
   * Min width of the container
   */
  minWidth: string;
  /**
   * More width
   */
  offset: number;
  /**
   * Debounce of the component
   */
  debounce: number;
  /**
   * Dropdown open state
   */
  isOpen: boolean;

  onChangeWidth?: (outerNavWidth: number) => void;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}

export interface PriorityContainerState {
  children: Array<React.ReactNode | React.ReactElement>;
  dropdownItems: Array<React.ReactElement>;
  lastItemWidth: number[];
}

interface UseToggleButtonReturn {
  bind: {
    onClick: () => void;
  };
}

export type DivElement = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;
