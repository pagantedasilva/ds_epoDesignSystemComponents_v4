import { groupStyles } from './styles';

export const overrides = (props: any, labeled: any, dataEpoAttr: any) => {
	return {
		Root: {
			style: () => {
				return {
					// eslint-disable-next-line no-restricted-globals
					...groupStyles(props.kind, props.toolbar, labeled, props.navigationStyle),
				};
			},
			props: {
				...{
					'data-epo': dataEpoAttr,
					className: `${props.spacing} buttongroup`,
				},
			},
		},
	};
};
