import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { groupStyles } from './styles';
import meta from '../../meta-data.json';

export const overrides = (props: any) => {
	const { ariaLabel, columnGap, disableKeyboardSupport, initialState, ...rest } = props;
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
				className: `${props.className}`,
				//role: props.mode, // a11y-todo: role='radiogroup' or 'group'
				role: props.mode == 'radio' ? 'radio' : 'group',
				'data-epo': `epo-buttonGroup-${meta.version}`,
				part: `epo-buttonGroup-${meta.version}`,
				'aria-hidden': !props.children ? true : null,
			},
		},
	};
};
