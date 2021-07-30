import { StandardEngine } from 'styletron-react';
import React, { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
	// Custom props shared between smart and dummy
	componentMap: Record<string, unknown>;
	// sidebar component
	sidebar?: React.ReactNode;
	// header component
	header?: React.ReactNode;
	// any DES component
	other?: React.ReactNode;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & Omit<React.ComponentProps<'div'>, 'ref'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {
	fit?: 'full-height' | 'full-width';
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	onIsCollapsedChange?: (isCollansed: boolean) => void;
}
