import { userData } from './../Header-next/storybook/mockData';
import { UserData } from '../Header-next/types';
import { CancelDrop, KeyboardCoordinateGetter, UniqueIdentifier, Modifiers } from '@dnd-kit/core';
import { ReactNode } from 'react';
import { SortingStrategy } from '@dnd-kit/sortable';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {}

export interface ISharedExternalProps {
	/**
	 * Data of the logged-in user
	 */
	userData?: UserData;
	/**
	 * Enables drag and drop for the app switcher
	 */
	isDraggable?: boolean;
	/**
	 * Event triggered once a drag and drop is finished.
	 * Updated state of the UserData (allProjects & highlightProject)
	 */
	onStateChange?: (userData: UserData) => {};
} // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	rootref?: any;
}

// Types for event handlings
export interface IHandlers {}

export interface MultipleContainerProps {
	adjustScale?: boolean;
	cancelDrop?: CancelDrop;
	columns?: number;
	containerStyle?: React.CSSProperties;
	coordinateGetter?: KeyboardCoordinateGetter;
	getItemStyles?(args: {
		value: UniqueIdentifier;
		index: number;
		overIndex: number;
		isDragging: boolean;
		containerId: UniqueIdentifier;
		isSorting: boolean;
		isDragOverlay: boolean;
	}): React.CSSProperties;
	wrapperStyle?(args: { index: number }): React.CSSProperties;
	itemCount?: number;
	items?: ReactNode | ReactNode[];
	handle?: boolean;
	renderItem?: any;
	strategy?: SortingStrategy;
	modifiers?: Modifiers;
	minimal?: boolean;
	trashable?: boolean;
	scrollable?: boolean;
	vertical?: boolean;
	children?: ReactNode[];
	onStateChange?: (containerData: {
		allProjects: UniqueIdentifier[];
		highlightedProjects: UniqueIdentifier[];
	}) => void;
}

export interface SortableItemProps {
	containerId: UniqueIdentifier;
	id: UniqueIdentifier;
	index: number;
	handle: boolean;
	disabled?: boolean;
	children?: ReactNode;
	style(args: any): React.CSSProperties;
	getIndex(id: UniqueIdentifier): number;
	renderItem(): React.ReactElement;
	wrapperStyle({ index }: { index: number }): React.CSSProperties;
}

export type Items = Record<UniqueIdentifier, UniqueIdentifier[]>;
