import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

export const overrides = (props: ISmartProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: {
				zIndex: 2,
			},
			props: {
				className: props.className,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				'data-epo': 'epo-dialog',
				...getBaseCustomProps(props),
				id: props.id,
			},
		},
		Close: {
			style: () => {
				return {
					display: 'none',
				};
			},
		},
	};
};
