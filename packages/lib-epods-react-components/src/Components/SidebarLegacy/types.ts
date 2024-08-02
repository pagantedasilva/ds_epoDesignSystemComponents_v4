import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';

export interface IItem {
  name?: string;
  label?: string;
  url?: string;
  icon?: string;
  action?: (e?: any) => void;
  tooltip?: { content: string; position: string; onMouseEnterDelay: number; onMouseLeaveDelay: number };
  itemsGroup?: IItem[] | undefined;
  /**
   * allowed: define whether there are permissions to see a view
   */
  allowed?: boolean;
  /**
   * denied: to display component when allowed is false
   */
  denied?: any;
  /**
   * displayMode: 0 or 1
   */
  displayMode?: number;
  wrap?: any;
  wrapAnchor?: any;
  wrapProps?: any;
  separator?: boolean;
  subItemsOpen?: boolean;
  iconAfter?: any;
  title?: any;
}

export interface ISmartState {}

// // Dummy and Smart shared props
interface ISharedOwnProps {
  // Custom props shared between smart and dummy
  items: IItem[] | undefined;
  bottomItems?: IItem[] | undefined;
  children?: ReactNode;
  title?: string;
  name?: string;
  isExpanded?: boolean;
  alignItems?: string;
  collapseButton?: boolean;
  scrollable?: boolean;
  itemSelected?: string;
  onExpand?: (expand: boolean) => void;
  collapseButtonPosition?: any;
  collapseButtonLabel?: any;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

interface ISmartOwnProps {
  // Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

interface IDummyOwnProps {
  // Props needed only by the dummy component
  engine?: StandardEngine;
  theme?: string;
  fit?: 'full-height' | 'full-width';
}

// // Types for event handlings
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
