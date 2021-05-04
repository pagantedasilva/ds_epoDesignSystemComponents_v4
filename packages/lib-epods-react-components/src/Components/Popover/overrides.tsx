import { popoverBaseStyle, popoverArrow } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './typesStateful';
import { IDummyProps as StatelesIDummyProps } from './typesStateless';

export const overrides = (props: IDummyProps & StatelesIDummyProps) => {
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
		backgroundWhite,
		isOpen,
		...rest
	} = props;

	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Inner: {
			props: {
				...getBaseCustomProps(props),
				...rest,
				'data-epo': 'epo-popover',
			},
			style: ({ $theme }: any) => {
				return {
					...popoverBaseStyle($theme, props),
				};
			},
		},
		Body: {},
		Arrow: {
			style: ({ $theme }: any) => {
				return {
					...popoverArrow($theme),
				};
			},
		},
	};
};
