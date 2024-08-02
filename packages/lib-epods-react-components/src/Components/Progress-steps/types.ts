import { ProgressStepsProps } from 'baseui/progress-steps';
import { StandardEngine } from 'styletron-react';

// TODO: redo all. search for an alternative, this component do not fit to aour needs

export const TYPE = {
  select: 'select',
  search: 'search',
};

export const SIZE = {
  default: 'default',
  compact: 'compact',
  large: 'large',
};

// export interface ISmartProps {
// 	smartProp1: boolean;
// }

export interface ISmartState {}

// export interface IDummyProps {
// 	dummyProp1: ISmartProps['smartProp1'];
// 	dummyProp2: ISmartState['smartState1'];
// 	dummyProp3: boolean;
// }

// // Dummy and Smart shared props
export interface ISharedOwnProps {
  engine?: StandardEngine;
  value?: number[];
  min?: number;
  max?: number;
  step?: number;
  sliderType?: string;
  current?: number;
  items?: any[];
  onChange?: (e?: any) => void;
  numbered?: boolean;
  children?: any;
  previousButton?: boolean;
  nextButton?: boolean;
  onFinishButton?: (e?: any) => void;
  name?: string;
  // Custom props shared between smart and dummy
  // dossierCodesResult: string[];
  // lastDossierCodesOpened: string[];
  // onOpen: React.MouseEventHandler<HTMLButtonElement>;
  // onSearchInputChanged: (dossierCode: string) => any;
}

type ISharedExternalProps = ProgressStepsProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
  // Props needed only by the dummy component
  engine?: StandardEngine;
  theme?: string;
  fit?: 'full-height' | 'full-width';
  space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl' | 'm-auto';
}

// // Types for event handlings
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
