import { StandardEngine } from 'styletron-react';

export interface IPanel {
	engine?: StandardEngine;
	title?: string;
	expanded?: boolean;
	children?: any;
	action?: string;
	onAction?: (e?: any) => void;
}
