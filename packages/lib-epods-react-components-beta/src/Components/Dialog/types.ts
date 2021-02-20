import { ModalProps } from 'baseui/modal';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface SIZE {
	default: 'default';
	full: 'full';
	auto: 'auto';
}

export interface SIZE_WIDTHS {
	default: '500px';
	full: '100%';
	auto: 'auto';
}
export interface ROLE {
	dialog: 'dialog';
	alertdialog: 'alertdialog';
}

export interface CLOSE_SOURCE {
	closeButton: 'closeButton';
	backdrop: 'backdrop';
	escape: 'escape';
}

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
	/**
	 * Title of the modal
	 */
	header?: ReactNode;
	/**
	 * Icon header
	 */
	icon?: string;
	/**
	 * Aternative text for the cancel button
	 */
	cancelButton?: string;
	/**
	 * If exists cancel button will render
	 */
	onCancelButton?: (e?: Event) => void;
	/**
	 * Aternative text for the primary button
	 */
	primaryButton?: string;
	/**
	 * If exists primary button will render
	 */
	onPrimaryButton?: (e?: Event) => void;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = ModalProps;

type ISharedProps = ISharedOwnProps & BaseCustomProps;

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

// State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
