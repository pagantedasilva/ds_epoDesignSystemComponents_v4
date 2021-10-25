import * as React from 'react';
import { IHandlers } from '../Header/types';

type TProcedure = {
	color: string;
	backgroundColor: string;
	borderColor: string;
};

type TLanguage = {
	color: string;
	backgroundColor: string;
};

export type TPhaseColors = Record<string, { code: string; label: string; color: string; backgroundColor: string }>;
export type TProcedureLanguageColors = Record<
	string,
	{ id: string; label: string; procedure: TProcedure; language: TLanguage }
>;
export type TPhaseTypes =
	| 'search'
	| 'examination'
	| 'opposition'
	| 'appeal'
	| 'post grand'
	| 'intake'
	| 'receiving section office'
	| 'undefined';
export type TContextMenuItems = {
	label: string;
	iconBefore?: string;
	iconAfter?: string;
	disabled?: boolean;
	href?: string;
};

export interface ISharedOwnProps {
	/**
	 * Defines the language
	 */
	language?: string;
	/**
	 * Defines the application phase
	 */
	phase?: TPhaseTypes;
	/**
	 * Defines the application number
	 */
	number: string;
	/**
	 * Optinal ossier number
	 */
	dossierNumber?: string;
	/**
	 * React Node of the context menu
	 */
	contextMenu?: React.ReactNode;
}

type ISharedExternalProps = {};

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

export type IDummyProps = ISharedOwnProps & ISmartOwnStateToDummyProps & IHandlers & ISharedExternalProps;
