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
				className: `${props.spacing} buttongroup`,
				role: props.mode,
				'data-epo': dataEpoAttr,
				ariaHidden: !props.children ? true : null,
			},
		},
	};
};
