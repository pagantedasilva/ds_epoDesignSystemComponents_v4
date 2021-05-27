import React from 'react';
import { Popover } from 'baseui/popover';
import { IDummyProps } from './typesStateless';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const StatelessPopover = (props: IDummyProps, ref: any) => {
	const { showArrow = true, anchorProps, overrides, onClickOutside, ...rest } = props;

	const onClickOutsideHandler = (event: MouseEvent) => {
		const popoverInstance = ref.current;

		if (!props.isOpen) return;
		const target = event.composedPath()[0];
		const contentEl = popoverInstance.popperRef.current;
		const anchorEl = popoverInstance.anchorRef.current;

		// Ignore document click if it came from popover or anchor
		if (!contentEl || contentEl === target || contentEl.contains(target)) {
			return;
		}
		if (!anchorEl || anchorEl === target || anchorEl.contains(target)) {
			return;
		}

		onClickOutside === null || onClickOutside === void 0 ? void 0 : onClickOutside(event);
	};

	return (
		<Popover
			ref={ref}
			showArrow={showArrow}
			overrides={overrides ? mergeOverrides(customOverrides(props), overrides) : customOverrides(props)}
			onClickOutside={onClickOutsideHandler}
			{...rest}
		>
			{anchorProps && (
				<div style={{ display: 'inline-flex' }} {...anchorProps}>
					{props.children}
				</div>
			)}
			{!anchorProps && props.children}
		</Popover>
	);
};
