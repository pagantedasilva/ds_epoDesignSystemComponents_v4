import { groupStyles } from './styles';

export const overrides = (dataProps: any, dataAria: any, props: any, dataEpoAttr: any) => {
	return {
		Root: {
			style: () => {
				return {
					...groupStyles(props),
				};
			},
			props: {
				...dataProps,
				...dataAria,
				className: `${props.className} buttongroup`,
				role: props.mode,
				'data-epo': dataEpoAttr,
				ariaHidden: !props.children ? true : null,
			},
		},
	};
};
