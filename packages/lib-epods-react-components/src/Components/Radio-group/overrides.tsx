import { RadioGroupRoot } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { RadioGroupProps } from '.';

export const radiogroupOverrides = (props: RadioGroupProps) => {
	const {
		overrides,
		children,
		disabled,
		required,
		isError,
		error,
		autoFocus,
		labelPlacement,
		onChange,
		onMouseEnter,
		onMouseLeave,
		onFocus,
		onBlur,
		...rest
	} = props;
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		RadioGroupRoot: {
			style: RadioGroupRoot(props),
			props: {
				...getBaseCustomProps(props),
				...rest,
				'data-epo': 'epo-radio-group',
				part: 'epo-radio-group',
			},
		},
	};
};
