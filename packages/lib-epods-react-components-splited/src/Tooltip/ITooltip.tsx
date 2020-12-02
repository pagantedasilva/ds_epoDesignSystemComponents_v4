import { StandardEngine } from 'styletron-react';

export interface ITooltip {
	engine?: StandardEngine;
	content?: React.ReactNode | string;
	iconBefore?: string;
	iconAfter?: string;
	position?: 'top' | 'right' | 'left' | 'bottom' | 'auto';
	children?: any;
	name?: string;
}
