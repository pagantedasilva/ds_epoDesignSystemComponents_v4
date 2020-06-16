import { StandardEngine } from 'styletron-react';

export interface IDecoupledPanel {
	engine?: StandardEngine;
	title?: string;
	expanded?: boolean;
	children?: any;
	cover?: boolean;
	action?: string;
	onAction?: (e?: any) => void;
}
