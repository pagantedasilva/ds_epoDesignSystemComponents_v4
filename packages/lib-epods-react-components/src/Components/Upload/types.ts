import { FileUploadProps } from 'primereact/fileupload';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Label of the drag and drop area.
   */
  dragDropLabel?: string;
  /**
   * Unique identifier for test purposes.
   */
  testId?: string;
  /**
   * determines template of component, renders item template for corporate
   * @default 'neutral'
   */
  template?: 'corporate' | 'neutral';
}

// We want our own size definition
export type ISharedExternalProps = FileUploadProps;

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

// Props needed only by the dummy component
export interface IDummyOwnProps {}

// Types for event handlings
export interface IHandlers {}
