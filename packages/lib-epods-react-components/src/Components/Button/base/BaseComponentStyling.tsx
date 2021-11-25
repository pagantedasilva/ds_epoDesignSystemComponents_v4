import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import { buttonBaseStyle, buttonKinds, buttonSizes, shapes } from '../styles';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: any, childrenText: any, ariaChecked: any) => {
	const { iconBefore, iconAfter, isLoading, isSelected, startEnhancer, endEnhancer, ...rest } = props;
	return {
		BaseButton: {
			style: ({ isSelected }: any) => {
				return {
					...buttonBaseStyle(props),
					...buttonSizes(props, props, childrenText),
					...buttonKinds({ ...props, kind: props.theme }, isSelected, props.navigationStyle), //TODO: review 3.0 (Kind or theme)
					...shapes(props),
					position: 'relative',
				};
			},
			props: {
				...rest,
				'data-epo': `epo-button-${meta.version}`,
				part: `epo-button-${meta.version}`,
				...ariaChecked,
			},
		},
		// StartEnhancer: {
		// 	style: () => {
		// 		return !props.iconAfter && !props.children && !props.text
		// 			? { marginRight: '0' }
		// 			: { marginRight: 'var(--epods--textIcon-space-button)' };
		// 	},
		// },
		// EndEnhancer: {
		// 	style: () => {
		// 		return !props.iconBefore && !props.children && !props.text
		// 			? { marginLeft: '0' }
		// 			: { marginLeft: 'var(--epods--textIcon-space-button)' };
		// 	},
		// },
		LoadingSpinner: {
			style: () => {
				return {
					width: 'var(--epods--font-size-p)',
					height: 'var(--epods--font-size-p)',
					borderRightColor: 'var(--epods--color-btn-link-disabled)',
					borderBottomColor: 'var(--epods--color-btn-link-disabled)',
					borderLeftColor: 'var(--epods--color-btn-link-disabled)',
					borderTopColor: 'white',
				};
			},
		},
	} as any;
};
