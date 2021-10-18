import React from 'react';
import { Popover } from 'baseui/popover';
import { IDummyProps } from './typesStateless';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

type TPopoverInstance = {
	popperRef: any;
	anchorRef: any;
};

/**
 * Used to use the expected ref - to be removed when we update bseui library
 * @param refs
 */
function useCombinedRefs(...refs: any) {
	const targetRef = React.useRef(null);

	React.useEffect(() => {
		refs.forEach((ref: any) => {
			if (!ref) return;

			if (typeof ref === 'function') {
				ref(targetRef.current);
			} else {
				ref.current = targetRef.current;
			}
		});
	}, [refs]);

	return targetRef;
}

export const StatelessPopover = (props: IDummyProps, ref: any) => {
	const { showArrow = true, anchorProps, overrides, onClickOutside, ...rest } = props;
	const innerRef = React.useRef(null);
	const combinedRef = useCombinedRefs(ref, innerRef);

	const onClickOutsideHandler = (event: MouseEvent) => {
		// Dirty fix - to be removed when we update baseui library
		const popoverInstance: TPopoverInstance = combinedRef.current || { popperRef: null, anchorRef: null };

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
			ref={combinedRef}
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
