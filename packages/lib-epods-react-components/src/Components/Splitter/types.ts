import { SplitterProps } from 'primereact/splitter';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * A callback function triggered on a gutter double-click event.
   */
  onGutterDoubleClick?: React.MouseEventHandler<HTMLElement>;
  /**
   * Allow or disallow the SplitterPanels to be resized.
   */
  allowResize?: boolean;
}

export type ISharedExternalProps = SplitterProps;

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

// Props needed only by the dummy component
export interface IDummyOwnProps {}

// Types for event handlings
export interface IHandlers {}
