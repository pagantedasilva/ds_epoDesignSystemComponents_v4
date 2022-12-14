import { Feedback as BaseFeedback } from '../index';
import React, { FC } from 'react';

import { ISmartCustomProps } from '../types';

export interface KIND {
	info: 'info';
	positive: 'positive';
	warning: 'warning';
	negative: 'negative';
	phantom: 'phantom';
}
export interface IPropTypes extends ISmartCustomProps {
	/**
	 * The number of milliseconds to wait before automatically dismissing a notification. This behavior is disabled when the value is set to 0.
	 */
	autoHideDuration?: number;
	/**
	 * Additional uncontroled elements to render.
	 */
	children?: ((args: { dismiss: () => void }) => React.ReactNode) | React.ReactNode;
	/**
	 * Shows the cross button at the top right corner.
	 */
	closeable?: boolean;
	/**
	 * Different colors for different notifications.
	 */
	kind?: KIND[keyof KIND];
	theme?: KIND[keyof KIND];
	/**
	 * Shows the title in a tooltip
	 */
	displayTitleOnTooltip?: boolean;
	/**
	 * Triggered with onClose event.
	 */
	onClose?: () => any;
	/**
	 * Triggered with onBlur event.
	 */
	onBlur?: (e: Event) => any;
	/**
	 * Triggered with onFocus event.
	 */
	onFocus?: (e: Event) => any;
	/**
	 * Triggered with onMouseEnter event.
	 */
	onMouseEnter?: (e: Event) => any;
	/**
	 * Triggered with onMouseLeave event.
	 */
	onMouseLeave?: (e: Event) => any;
	/**
	 * React control property.
	 */
	key?: React.Key;
}

export const Feedback: FC<IPropTypes> = props => {
	return <BaseFeedback {...props} />;
};

export default React.memo(Feedback);
