import { Feedback } from '../index';
import React, { FC } from 'react';
import { KIND, TYPE } from 'baseui/toast';

/**
 * Feedbacks provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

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
	link?: {
		text: string;
		url?: string;
		action?: (e?: any) => void;
	};
	name?: string;
}

export const DocFeedback: FC<IPropTypes> = (props) => {
    return (
        <Feedback {...props}/>
    )
}

export default React.memo(Feedback);