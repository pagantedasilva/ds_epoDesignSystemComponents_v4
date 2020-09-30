import { ReactNode } from 'react';
import { TagProps, KIND, VARIANT } from 'baseui/tag';
import { StandardEngine } from 'styletron-react';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {
	variant?: keyof VARIANT;
	kind?: Exclude<keyof KIND, 'custom'>;
	closeable?: boolean;
	disabled?: boolean;
	onClick?: (e: Event, children?: ReactNode) => void;
	onActionClick?: (e: Event, children?: ReactNode) => void;
	children: React.ReactNode;
	dataQA?: string;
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

// External libraries props shared between smart and dummy
type ISharedExternalProps = TagProps;

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)
export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	engine?: StandardEngine;
	theme?: string;
	fit?: 'full-height' | 'full-width';
	space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl' | 'm-auto';
}

// Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
