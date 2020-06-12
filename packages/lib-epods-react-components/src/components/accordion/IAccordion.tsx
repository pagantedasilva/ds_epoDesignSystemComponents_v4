import { StandardEngine } from 'styletron-react';

export interface IAccordion {
	engine?: StandardEngine;
	title?: string;
	expanded?: boolean;
	children?: any;
	multiple?: boolean;
}
