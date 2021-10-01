import { Overrides } from 'baseui/overrides';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { groupStyles } from './styles';

export const overrides = (props: any): Overrides<any> => {
	const { ariaLabel, viewref, ...rest } = props;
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
				'data-epo': `epo-buttongroup`,
				'aria-hidden': !props.children ? true : null,
			},
		},
	};
};
