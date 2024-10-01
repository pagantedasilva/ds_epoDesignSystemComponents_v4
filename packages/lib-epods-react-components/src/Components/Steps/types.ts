import { StepsProps } from 'primereact/steps';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface ISharedOwnProps {
  /**
   * Unique identifier for test purposes.
   */
  testId?: string;
  /**
   * Defines the variant of the component
   */
  variant?: 'circle' | 'square' | 'decorated-circle' | 'decorated-square';
  /**
   * Defines the placement of the component steps
   */
  placement?: 'left' | 'center';
  /**
   * Defines the size of the component steps
   */
  size?: 'default' | 'large';
}

export type ISharedProps = StepsProps & ISharedOwnProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps & BaseCustomProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
}

export interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {}

// // Types for event handlings
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
