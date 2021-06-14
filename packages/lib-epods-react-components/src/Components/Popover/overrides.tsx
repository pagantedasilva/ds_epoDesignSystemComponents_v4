import { popoverBaseStyle, popoverBodyStyle, popoverArrow } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './typesStateful';
import { IDummyProps as StatelesIDummyProps } from './typesStateless';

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
		BgColor,
		isOpen,
		onClickOutside,
		...rest
	} = props;

	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Inner: {
			props: {
				...getBaseCustomProps(props),
				...rest,
				'data-epo': 'epo-popover',
				part: 'epo-popover',
			},
			style: ({ $theme }: any) => {
				return {
					...popoverBaseStyle($theme, props),
					//...(overrides.Inner && overrides.Inner.style),
				};
			},
		},
		Body: {
			style: ({ $theme }: any) => {
				return {
					...popoverBodyStyle($theme),
					//...(overrides.Body && overrides.Body.style),
				};
			},
		},
		Arrow: {
			style: ({ $theme }: any) => {
				return {
					...popoverArrow($theme, props),
					//...(overrides.Arrow && overrides.Arrow.style),
				};
			},
		},
	};
};
