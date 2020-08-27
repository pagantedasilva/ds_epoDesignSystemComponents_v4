import { ReactNode } from 'react';
import { TagProps, KIND, VARIANT } from 'baseui/tag';
import { StandardEngine } from 'styletron-react';

export interface ISmartState {}

// Dummy and Smart shared props
interface ISharedOwnProps {
	variant?: keyof VARIANT;
	kind?: Exclude<keyof KIND, 'custom'>;
	closeable?: boolean;
	disabled?: boolean;
	onClick?: (e: Event, children?: ReactNode) => void;
	onActionClick?: (e: Event, children?: ReactNode) => void;
	children: React.ReactNode;
	dataQA?: string;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = TagProps;

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)
interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

interface IDummyOwnProps {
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
