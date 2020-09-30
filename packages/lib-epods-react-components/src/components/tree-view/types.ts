import { TreeViewProps, TreeNode } from 'baseui/tree-view';
import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';

export interface ISmartState {}

export interface ITreeNodeEPO {
	id: number | string;
	name: string;
	isExpanded?: boolean;
	children?: ITreeNodeEPO[];
	rightLabel?: ReactNode;
	checked?: boolean;
	leftLabel?: ReactNode;
}
// // Dummy and Smart shared props
export interface ISharedOwnProps {
	trayNavigation?: boolean;
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}

export type ISharedExternalProps = TreeViewProps; // External libraries props shared between smart and dummy

export type ISharedProps = ISharedOwnProps & ISharedExternalProps; //Exclude<keyof ISharedOwnProps & ISharedExternalProps, 'data'>;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	bold?: any;
	checkbox?: boolean;
	initialData: ITreeNodeEPO[];
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	engine?: StandardEngine;
	theme?: string;
	fit?: 'full-height' | 'full-width';
	space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl';
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
