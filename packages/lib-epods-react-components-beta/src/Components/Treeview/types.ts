import { TreeViewProps, TreeNode as _TreeNode } from 'baseui/tree-view';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export type TreeNode = _TreeNode;

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ---------------------------------
 */
export interface ISharedOwnProps {
	/**
	 *
	 */
	defaulInteractiveCallback?: any;
	/**
	 * selectable?:
	 *
	 */
	selectable?: boolean;
	/**
	 * onSelect
	 */
	onSelect?: any;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = TreeViewProps;

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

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

interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
