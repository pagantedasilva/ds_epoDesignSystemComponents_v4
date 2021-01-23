import { StandardEngine } from 'styletron-react';
import { StatefulTooltipProps } from 'baseui/tooltip';

interface ITooltip {
	engine?: StandardEngine;
	content?: React.ReactNode | string;
	iconBefore?: string;
	iconAfter?: string;
	position?: 'top' | 'right' | 'left' | 'bottom' | 'auto';
	children?: any;
	name?: string;
}


export type ITooltipProps = ITooltip & StatefulTooltipProps;
