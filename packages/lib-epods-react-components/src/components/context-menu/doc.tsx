import React, { Component, ReactNode } from 'react';
import { MenuItem } from 'primereact/components/menuitem/MenuItem';

/**
 * 
 */
export class DocContext extends Component<IPropTypes> {
	static defaultProps = {
		disabled: false,
		accordion: true,
		renderPanelContent: false,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
    id?: string;
    model?: MenuItem[];
    style?: object;
    className?: string;
    global?: boolean;
    autoZIndex?: boolean;
    baseZIndex?: number;
    appendTo?: any;
    onShow?(e: Event): void;
    onHide?(e: Event): void;
}

