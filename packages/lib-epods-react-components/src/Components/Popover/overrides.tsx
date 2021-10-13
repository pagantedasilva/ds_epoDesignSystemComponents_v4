import { popoverBaseStyle, popoverArrow } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

export const overrides = (props: any) => {
	const {
		accessibilityType,
		focusLock,
		autoFocus,
		returnFocus,
		ignoreBoundary,
		onMouseEnterDelay,
		onMouseLeaveDelay,
		placement,
		showArrow,
		triggerType,
		mountNode,
		animateOutTime,
		popperOptions,
		renderAll,
		children,
		content,
		overrides = {},
		isOpen,
		onClickOutside,
		initialState,
		dismissOnEsc,
		dismissOnClickOutside,
		...rest
	} = props;

	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Inner: {
			props: {
				...getBaseCustomProps(props),
				...rest,
				'data-epo': 'epo-popover',
				$as: 'div',
			},
			style: ({ $theme }: any) => {
				return {
					...popoverBaseStyle($theme, props),
				};
			},
		},
		Arrow: {
			style: ({ $theme }: any) => {
				return {
					...popoverArrow($theme, props),
				};
			},
		},
	};
};
