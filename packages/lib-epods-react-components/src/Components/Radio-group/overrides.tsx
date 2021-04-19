import { RadioGroupRoot } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { RadioGroupProps } from '.';

export const radiogroupOverrides = (props: RadioGroupProps) => {
	const { error, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		RadioGroupRoot: {
			style: RadioGroupRoot(props),
			props: {
				...getBaseCustomProps(props),
				...rest,
				'data-epo': 'epo-radio-group',
			},
		},
	};
};
