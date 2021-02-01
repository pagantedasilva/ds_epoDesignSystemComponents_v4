import { TabsProps } from 'baseui/tabs';
import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';
import { SpacingProp } from '../../Utilities/types/SharedProps';

export const TYPE = {
	select: 'select',
	search: 'search',
};

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

export interface ISmartState {}

//Dummy and Smart shared props
export interface ISharedOwnProps {
	children?: ReactNode;
	items?: { content: string; value: string; title: string; allowed?: boolean }[];
	fill?: string;
	arrows?: boolean;
	initTab?: number;
	reverse?: boolean;
	headerColor?: boolean;
}

export interface ITabsPropsLite extends Omit<TabsProps, 'children'> {}
type ISharedExternalProps = ITabsPropsLite; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & SpacingProp & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

// Children is required by baseui props, but dont need anymore.
export interface ISmartPropsLite extends Omit<ISmartProps, 'children'> {}

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

// Children is required by baseui props, but dont need anymore.

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	engine?: StandardEngine;
	theme?: string;
	fit?: 'full-height' | 'full-width';
}

// Types for event handlings
export interface IHandlers {}
