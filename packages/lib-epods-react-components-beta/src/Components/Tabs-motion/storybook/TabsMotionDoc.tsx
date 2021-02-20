import React, { FC, ReactNode } from 'react';
import { Tabs } from '../index';

export interface IPropTypes {
	/**
	 * Activate tabs when they receive focus.
	 */
	activateOnFocus?: boolean;
	/**
	 * Key of the the tab to be selected.
	 */
	activeKey?: string;
	/**
	 * An array of Tab components.
	 */
	children?: ReactNode;
	/**
	 * Disable all non-active tabs.
	 */
	disabled?: boolean;
	/**
	 * Determines how Tabs fill the TabList.
	 */
	fill?: 'fixed' | 'intrinsic';
	/**
	 * Change handler that is called every time a new tab is selected.
	 */
	onChange?: (params: {activeKey: React.Key}) => void;
	/**
	 * The orientation of the tab component.
	 */
	orientation?: 'vertical' | 'horizontal';
	/**
	 * Renders all tab content for SEO purposes regardless of tab active state.
	 */
	renderAll?: boolean;
	/**
	 * Add class attribute to the component
	 */
	className?: string
	/*
	 * Custom properties
	 */
	items?: { content: string; value: string; title: string; allowed?: boolean }[];
	arrows?: boolean;
	initTab?: number;
	reverse?: boolean;
	headerColor?: boolean;
}


export const DocTabs: FC<IPropTypes> = (props) => {
    return (
        <Tabs {...props}/>
    )
}

export default React.memo(Tabs);