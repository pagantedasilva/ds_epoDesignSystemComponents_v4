import { RadioGroupRoot } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { IDummyProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

export const radiogroupOverrides = (props: IDummyProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		RadioGroupRoot: {
			style: RadioGroupRoot(props),
			props: {
				id: props.id,
				className: props.className,
				'data-epo': 'epo-radio-group',
				...getBaseCustomProps(props),
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
			},
		},
	};
};
