import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
/**
 * Tabs are a navigational element that allows users to easily move between groups of related content.
 */
export class DocTabs extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		orientation: 'horizontal',
		fill: 'fixed',
	};
	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Activate tabs when they receive focus.
	 */
	activateOnFocus: boolean;
	/**
	 * Key of the the tab to be selected.
	 */
	activeKey: string;
	/**
	 * An array of Tab components.
	 */
	children: ReactNode;
	/**
	 * Disable all non-active tabs.
	 */
	disabled: boolean;
	/**
	 * Determines how Tabs fill the TabList.
	 */
	fill: 'fixed' | 'intrinsic';
	/**
	 * Change handler that is called every time a new tab is selected.
	 */
	onChange: (e: Event) => void;
	/**
	 * The orientation of the tab component.
	 */
	orientation: 'vertical' | 'horizontal';
	/**
	 * Renders all tab content for SEO purposes regardless of tab active state.
	 */
	renderAll: boolean;
	/**
	 * Add space to the component
	 */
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

export default DocTabs;
