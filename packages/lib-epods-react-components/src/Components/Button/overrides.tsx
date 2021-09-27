import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { buttonBaseStyle, buttonSizes, buttonKinds, shapes } from './styles';

export const overrides = (
	props: any,
	newProps: any,
	dataProps: any,
	dataAria: any,
	childrenText: any,
	ariaChecked: any,
	parentTheme: any,
	groupPosition: any
) => {
	const { iconBefore, iconAfter, isLoading, isSelected, startEnhancer, endEnhancer, ...rest } = props;
	//console.log('buttonoverrides', props);
	const groupMargin = (groupPosition == "middle" || groupPosition == "last") && (parentTheme == "tertiary" || parentTheme == "toggle") ? { marginLeft: '-0.1rem' } : {}
	return {
		BaseButton: {
			style: ({ isSelected, $theme }: any) => {
				return {
					...buttonBaseStyle(props),
					...buttonSizes(props, props, childrenText),
					...buttonKinds(newProps, isSelected, props.navigationStyle, parentTheme),
					...shapes(props, groupPosition),
					position: 'relative',
					...groupMargin
				};
			},
			props: {
				...getBaseCustomProps(props),
				...rest,
				'data-epo': 'epo-button',
				...ariaChecked,
			},
		},
		StartEnhancer: {
			style: () => {
				return !props.iconAfter && !props.children && !props.text
					? { marginRight: '0' }
					: { marginRight: 'var(--epods--textIcon-space-button)' };
			},
		},
		EndEnhancer: {
			style: () => {
				return !props.iconBefore && !props.children && !props.text
					? { marginLeft: '0' }
					: { marginLeft: 'var(--epods--textIcon-space-button)' };
			},
		},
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
	};
};
