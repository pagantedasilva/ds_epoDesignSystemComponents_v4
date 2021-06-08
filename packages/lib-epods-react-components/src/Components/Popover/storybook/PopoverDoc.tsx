import React, { FC } from 'react';
import { StatefulPopover } from '../index';
import { StatefulPopoverProps } from 'baseui/popover';
import { ACCESSIBILITY_TYPE, State, StateReducer, TETHER_PLACEMENT, TRIGGER_TYPE } from '../typesStateful';

export interface IPropTypes extends StatefulPopoverProps {
	/**
	 * Controls how this popover behaves for screen readers and other assistive devices
	 */
	accessibilityType?: ACCESSIBILITY_TYPE[keyof ACCESSIBILITY_TYPE];
	/**
	 * If true, focus will be locked to the popover contents
	 */
	focusLock?: boolean;
	/**
	 * If true, focus will shift to the first interactive element within the popover
	 */
	autoFocus?: boolean;
	/**
	 * If true, focus will shift back to the original element after popover closes. Set this to false if focusing the original element triggers the popover.
	 */
	returnFocus?: boolean;
	/**
	 * If true, popover element will not avoid element boundaries
	 */
	ignoreBoundary?: boolean;
	/**
	 * Number of milliseconds to wait before showing the popover after mouse enters the trigger element
	 */
	onMouseEnterDelay?: number;
	/**
	 * Number of milliseconds to wait before hiding the popover after mouse leaves the trigger element
	 */
	onMouseLeaveDelay?: number;
	/**
	 * Controls how to position the popover relative to the target.
	 */
	placement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
	/**
	 * If true, an arrow will be shown pointing from the popover to the trigger element
	 */
	showArrow?: boolean;
	/**
	 * Controls how to position the popover relative to the target
	 */
	triggerType?: TRIGGER_TYPE[keyof TRIGGER_TYPE];
	/**
	 * Defines where to mount the popover. It accepts an HTMLElement
	 */
	mountNode?: HTMLElement;
	/**
	 * Number of milliseconds used to fade out the popover
	 */
	animateOutTime?: number;
	/**
	 * Popper options override https://popper.js.org/popper-documentation.html#Popper.Defaults.
	 */
	popperOptions?: any;
	/**
	 * Renders all popover content for SEO purposes regardless of popover isOpen state
	 */
	renderAll?: boolean;
	/**
	 * The content that will trigger the popover
	 */
	children?: React.ReactNode;
	/**
	 * The content of the popover
	 */
	content?: React.ReactNode | ((args: { close: () => void }) => React.ReactNode);
	/**
	 * Dismiss the popover when click outside of the popover itself
	 */
	dismissOnClickOutside?: boolean;
	/**
	 * Dismiss the popover when click the escape key on a keyboard
	 */
	dismissOnEsc?: boolean;
	/**
	 * Sets the status of the tooltip
	 */
	isOpen?: boolean;
	/**
	 * Sets the initial state for the stateful-tooltip
	 */
	initialState?: State;
	/**
	 * white popocer
	 */
	BgColor?: boolean;
	/**
	 * Calls an onBlur event
	 */
	onBlur?: (event: Event) => any;
	/**
	 * 	Calls an onFocus event
	 */
	onFocus?: (event: Event) => React.FocusEventHandler<HTMLElement>;
	/**
	 * Calls an onOpen event
	 */
	onOpen?: () => any;
	/**
	 * Calls an onClose event
	 */
	onClose?: () => any;
}

export const StatefulPopoverDoc: FC<IPropTypes> = props => {
	return <StatefulPopover {...props} />;
};

export default React.memo(StatefulPopover);
