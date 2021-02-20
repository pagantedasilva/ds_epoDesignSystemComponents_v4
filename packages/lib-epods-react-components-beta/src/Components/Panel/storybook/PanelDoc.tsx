import { Panel } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';


export interface IPropTypes extends ISmartCustomProps {
	disabled?: boolean;
	onChange?: (args: {expanded: boolean}) => any;
	onClick?: (e: Event) => any;
	onKeyDown?: (e: KeyboardEvent) => any;
	renderPanelContent?: boolean;
	renderAll?: boolean;
	expanded?: boolean;
	children?: ReactNode;
	action?: string;
	onAction?: (e?: Event) => void;
}

export const DocPanel: FC<IPropTypes> = (props) => {
    return (
        <Panel {...props}>Content</Panel>
    )
}

export default React.memo(Panel);