import { SelectProps } from 'baseui/select';
import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';
import { IItem } from '../side-bar/types';

export type ActionType = {
	icon: string;
	action?: () => void;
	number?: number;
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
	// Custom props shared between smart and dummy
	isDrawer?: boolean;
	appName?: string;
	drawerTitle?: string;
	drawerItems?: IItem[] | undefined;
	headerActions?: ActionType[] | undefined;
	leftSection?: ReactNode;
	left2Section?: ReactNode;
	left3Section?: ReactNode;
	centerSection?: ReactNode;
	rightSection?: ReactNode;
	isOpenDrawer?: boolean;
	onOpenDrawer?: (boolean: boolean) => void;
	drawerItemSelected?: string;
}

type ISharedExternalProps = SelectProps; // External libraries props shared between smart and dummy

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
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
