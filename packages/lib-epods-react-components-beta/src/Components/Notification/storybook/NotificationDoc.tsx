import { Notification } from '../index';
import React, { FC } from 'react';

/**
 * Notifications provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

 
export interface KIND {
	info: 'info';
	positive: 'positive';
	warning: 'warning';
	negative: 'negative';
	neutral: 'neutral';
}

export interface IPropTypes {
	autoHideDuration?: number;
	children?:
	  | ((args: {dismiss: () => void}) => React.ReactNode)
	  | React.ReactNode;
	closeable?: boolean;
	kind?: KIND[keyof KIND];
	onClose?: () => any;
	onBlur?: (e: Event) => any;
	onFocus?: (e: Event) => any;
	onMouseEnter?: (e: Event) => any;
	onMouseLeave?: (e: Event) => any;
	key?: React.Key;
	text: string;
	title?: string;
	autohide?: boolean;
	name?: string;	
	externalLink?: {
		text: string;
		action?: (e?: any) => void;
	};
	link?: {
		text: string;
		url?: string;
		action?: (e?: any) => void;
	};
}

export const DocNotification: FC<IPropTypes> = (props) => {
    return (
        <Notification {...props}/>
    )
}

export default React.memo(Notification);