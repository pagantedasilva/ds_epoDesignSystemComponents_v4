import { TextareaProps } from 'baseui/textarea';
import { StandardEngine } from 'styletron-react';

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
	resizable?: boolean;
	// Custom props shared between smart and dummy
	// dossierCodesResult: string[];
	// lastDossierCodesOpened: string[];
	// onOpen: React.MouseEventHandler<HTMLButtonElement>;
	// onSearchInputChanged: (dossierCode: string) => any;
}

type ISharedExternalProps = TextareaProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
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

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	engine?: StandardEngine;
	theme?: string;
	fit?: 'full-height' | 'full-width';
	space?: 'inset-xs' | 'inset-s' | 'inset-m' | 'inset-l' | 'inset-xl';
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
