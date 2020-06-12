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
	headerDrawer?: boolean;
	headerAppName?: string;
	headerDrawerTitle?: string;
	headerDrawerItems?: IItem[];
	headerActions?: ActionType[];
	headerCenterSection?: ReactNode;
	headerRightSection?: ReactNode;
	headerIsOpenDrawer?: boolean;
	menuItems?: IItem[];
	menuIsExpanded?: boolean;
	menuTitle?: string;
	menuItemSelected?: string;
	menuAlignItems?: string;
	menuWidthExpanded?: string;
	menuCollapseButton?: boolean;
	menuScrollable?: boolean;
	children?: any;
	onOpenDrawerHeader?: (boolean: boolean) => void;
	headerDrawerItemSelected?: string;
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
	combineDrawerItems?: IItem[];
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
