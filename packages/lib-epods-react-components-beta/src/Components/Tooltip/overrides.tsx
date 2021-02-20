import { tooltipBaseStyle, tooltipArrow } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { TooltipProps } from './';

export const overrides = (props: TooltipProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Inner: {
			props: {
				'data-epo': 'epo-tooltip',
				className: props.className,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				key: props.HtmlKey,
				ref: props.HtmlRef,
				title: props.HtmlTitle,
				id: props.id,
			},
			style: ({ $theme }: any) => {
				return {
					...tooltipBaseStyle($theme),
				};
			},
		},
		Body: {},
		Arrow: {
			style: ({ $theme }: any) => {
				return {
					...tooltipArrow($theme),
				};
			},
		},
	}
}