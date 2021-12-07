import { popoverBaseStyle, popoverBodyStyle, popoverArrow } from './styles';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import * as meta from '../../meta-data.json';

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
		onEsc,
		...rest
	} = props;

	return {
		Inner: {
			props: {
				...getBaseCustomProps(props),
				...rest,
				'data-epo': `epo-popover-${meta.version}`,
				part: `epo-popover-${meta.version}`,
				$as: 'div',
			},
			style: ({ $theme }: any) => {
				return {
					...popoverBaseStyle($theme, props),
 				};
			},
		},
		/*Body: {
			style: () => {
				return {
					...popoverBodyStyle(), // TODO: review v3.0
				};
			},
		}, */
		Arrow: {
			props: {
				'data-epo': `epo-popover-${meta.version}`,
				part: `epo-popover-${meta.version}`,
			},
			style: ({ $theme }: any) => {
				return {
					...popoverArrow($theme, props),
				};
			},
		},
	};
};
