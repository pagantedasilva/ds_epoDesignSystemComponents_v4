import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { groupStyles } from './styles';

export const overrides = (dataProps: any, dataAria: any, props: any, dataEpoAttr: any) => {
	const { ariaLabel, viewref, columnGap, disableKeyboardSupport, ...rest } = props;
	return {
		Root: {
			style: () => {
				return {
					...groupStyles(props),
				};
			},
			props: {
				...getBaseCustomProps(props),
				...rest,
				className: `${props.className} buttongroup`,
				role: props.mode,
				'data-epo': dataEpoAttr,
				'aria-hidden': !props.children ? true : null,
			},
		},
	};
};
