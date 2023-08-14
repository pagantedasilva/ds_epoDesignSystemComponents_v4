import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/SharedProps';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	editorConfiguration?: any;
	data?: ReactNode;
	disabled?: boolean;
	isDarkTheme?: boolean;
}

type ISharedProps = ISharedOwnProps & BaseCustomProps;

type ISharedExternalProps = {};
/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISharedProps & ISharedExternalProps;

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = ISharedProps & ISharedExternalProps & IHandlers;

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	onReady?: any;
	onChange?: any;
	onFocus?: any;
	onBlur?: any;
	onError?: any;
}
