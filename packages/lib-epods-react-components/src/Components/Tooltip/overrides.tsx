import { tooltipBaseStyle, tooltipArrow, tooltipBody } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { TooltipProps } from './';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

export const overrides = (props: TooltipProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Inner: {
			props: {
				'data-epo': 'epo-tooltip',
				className: props.className,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				...getBaseCustomProps(props),
				id: props.id,
			},
			style: ({ $theme }: any) => {
				return {
					...tooltipBaseStyle($theme),
				};
			},
		},
		Body: {
			style: ({ $theme }: any) => {
				return { ...tooltipBody($theme) };
			},
		},
		Arrow: {
			style: ({ $theme }: any) => {
				return {
					...tooltipArrow($theme),
				};
			},
		},
	};
};
