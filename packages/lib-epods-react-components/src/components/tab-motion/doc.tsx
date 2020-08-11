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
	 * An array of Tab components.
	 */
	children: ReactNode;
	/**
	 * The orientation of the tab component.
	 */
	orientation: 'vertical' | 'horizontal';
	/**
	 * Disable all non-active tabs.
	 */
	disabled: boolean;
	/**
	 * TODO
	 */
	active?: boolean;
	/**
	 * TODO
	 */
	key?: React.Key;
	/**
	 * TODO
	 */
	onClick?: (e: Event) => any;
	/**
	 * TODO
	 */
	onKeyDown?: (e: Event) => any;
	/**
	 * TODO
	 */
	onSelect?: () => any;
	/**
	 * TODO
	 */
	title?: React.ReactNode;
	/**
	 * TODO
	 */
	id?: string;
}

export default DocTabs;
