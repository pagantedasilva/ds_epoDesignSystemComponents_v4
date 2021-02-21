import { buttonBaseStyle, buttonSizes, buttonKinds, shapes } from './styles';

export const overrides = (
	props: any,
	newProps: any,
	dataProps: any,
	dataAria: any,
	childrenText: any,
	ariaChecked: any,
) => {
	return {
		BaseButton: {
			style: ({ isSelected }: any) => {
				return {
					...buttonBaseStyle(props),
					...buttonSizes(props, props, childrenText),
					...buttonKinds(newProps, isSelected, props.navigationStyle),
					...shapes(props),
					position: 'relative',
				};
			},
			props: {
				'data-epo': 'epo-button',
				id: props.id,
				name: props.name,
				key: props.HtmlKey,
				ref: props.HtmlRef,
				title: props.HtmlTitle,
				role: props.role,
				type: props.type,
				className: props.className,
				tabIndex: props.tabIndex,
				...dataProps,
				...dataAria,
				...ariaChecked,
				autoFocus: props.autoFocus,
				form: props.form,
				formAction: props.formAction,
				formEncType: props.formEncType,
				formMethod: props.formMethod,
				formNoValidate: props.formNoValidate,
				formTarget: props.formTarget,
				value: props.value,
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
