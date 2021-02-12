import React from 'react';
import { MIcon } from '../Icon';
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
				role: props.role,
				type: props.type,
				className: props.spacing,
				tabIndex: props.tabIndex,
				...dataProps,
				...dataAria,
				...ariaChecked,
			},
		},
		StartEnhancer: {
			style: () => {
				return !props.iconAfter && !props.children ? {marginRight: "0"} : {}
			}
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