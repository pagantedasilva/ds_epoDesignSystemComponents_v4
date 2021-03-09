import React, { FC } from 'react';
import { StatefulPopover, StatlessPopover } from '../index';
import { StatefulPopoverProps } from 'baseui/popover';
import { ACCESSIBILITY_TYPE, State, StateReducer, TETHER_PLACEMENT, TRIGGER_TYPE } from '../typesStateful';

interface IPopover extends StatefulPopoverProps {
	/**
	 * Controls how this popover behaves for screen readers and other assistive devices
	 */
	accessibilityType?: ACCESSIBILITY_TYPE[keyof ACCESSIBILITY_TYPE];
	/**
	 * If true, focus will be locked to the popover contents.
	 */
	focusLock?: boolean;
	/**
	 * If true, focus will shift to the first interactive element within the popover.
	 */
	autoFocus?: boolean;
	/**
	 * If true, focus will shift back to the original element after popover closes. Set this to false if focusing the original element triggers the popover.
	 */
	returnFocus?: boolean;
	/**
	 * If true, popover element will not avoid element boundaries.
	 */
	ignoreBoundary?: boolean;
	/**
	 * Number of milliseconds to wait before showing the popover after mouse enters the trigger element.
	 */
	onMouseEnterDelay?: number;
	/**
	 * Number of milliseconds to wait before hiding the popover after mouse leaves the trigger element.
	 */
	onMouseLeaveDelay?: number;
	/**
	 * Controls how to position the popover relative to the target.
	 * overwrite by props.position
	 */
	// placement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
	/**
	 * If true, an arrow will be shown pointing from the popover to the trigger element.
	 */
	showArrow?: boolean;
	/**
	 * Controls how to position the popover relative to the target.
	 */
	triggerType?: TRIGGER_TYPE[keyof TRIGGER_TYPE];
	/**
	 * Defines where to mount the popover. It accepts an HTMLElement.
	 */
	mountNode?: HTMLElement;
	/**
	 * Number of milliseconds used to fade out the popover.
	 */
	animateOutTime?: number;
	/**
	 * Popper options override https://popper.js.org/popper-documentation.html#Popper.Defaults.
	 */
	popperOptions?: any;
	/**
	 * Renders all popover content for SEO purposes regardless of popover isOpen state.
	 */
	renderAll?: boolean;
	/**
	 * The content that will trigger the popover.
	 */
	children?: React.ReactNode;
	/**
	 * The content of the popover.
	 */
	content?: React.ReactNode | ((args: { close: () => void }) => React.ReactNode);
	/**
	 * The DS component of the popover.
	 */
	component?: React.ReactNode | ((args: { close: () => void }) => React.ReactNode);
	/**
	 *
	 */
	dismissOnClickOutside?: boolean;
	/**
	 *
	 */
	dismissOnEsc?: boolean;
	/**
	 *
	 */
	initialState?: State;
	/**
	 *
	 */
	onClose?: () => any;
	/**
	 *
	 */
	onOpen?: () => any;
	/**
	 *
	 */

	// TODO: Review, this is what the Documentation says, avove, what the real props are (stateful vs stateless ??)
	// stateReducer?: StateReducer;
	// /**
	//  * Called the onBlur event triggers.
	//  */
	// onBlur: () => any;
	// /**
	//  * 	Called when ESC keypress triggers.
	//  */
	// onEsc: (e: any) => any;
	// /**
	//  * 	Called the onFocus event triggers.
	//  */
	// onFocus: (e: any) => any;
	// /**
	//  * 	Called when mouseEnter triggers.
	//  */
	// onMouseEnter: (e: any) => any;
	// /**
	//  * 	Called when mouseLeave triggers.
	//  */
	// onMouseLeave: (e: any) => any;
}

export const PopoverDoc: FC<IPopover> = props => {
	return <StatefulPopover {...props} />;
};

export default React.memo(StatefulPopover);
