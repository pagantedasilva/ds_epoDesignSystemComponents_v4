import { StandardEngine } from 'styletron-react';
import { ButtonHTMLAttributes } from 'react';

interface IItems {
	home?: string;
	ellipsis?: boolean;
	label: string;
	url?: string;
	allowed?: boolean;
	displayMode?: number;
	denied?: any;
	navLink?: any;
}

export interface IBreadcrumbs {
	engine?: StandardEngine;
	items?: IItems[];
	children?: React.ReactNode;
	name?: string;
	collapse?: boolean;
	collapseItems?: number;
}
