import { popoverBaseStyle, popoverArrow } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { PopoverProps } from './';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

export const overrides = (props: PopoverProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Inner: {
			props: {
				'data-epo': 'epo-popover',
				className: props.className,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				...getBaseCustomProps(props),
				id: props.id,
			},
			style: ({ $theme }: any) => {
				return {
					...popoverBaseStyle($theme),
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
