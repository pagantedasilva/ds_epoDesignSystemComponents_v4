import { StandardEngine } from 'styletron-react';

export interface IFeedback {
	engine?: StandardEngine;
	kind?: string | undefined;
	text: string;
	duration?: number | string;
	autohide?: boolean;
	link?: {
		text?: string;
		url?: string;
		action?: (e?: any) => void;
	};
	name?: string;
}
