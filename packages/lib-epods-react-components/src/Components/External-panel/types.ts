import { AccordionProps, StatefulPanelProps } from 'baseui/accordion';

export interface ISmartState {}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
  expanded?: boolean;
  children?: any;
  cover?: boolean;
  layout?: 'relative' | 'fit-content' | 'default' | (string & Record<never, never>);
}

type ISharedExternalProps = AccordionProps & StatefulPanelProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps & React.ComponentPropsWithRef<'div'>;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {}

// // Types for event handlings
export interface IHandlers {}
