import { tooltipBaseStyle, tooltipArrow } from './styles';

export const overrides = {
	Inner: {
		props: {
			'data-epo': 'epo-tooltip',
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
};
