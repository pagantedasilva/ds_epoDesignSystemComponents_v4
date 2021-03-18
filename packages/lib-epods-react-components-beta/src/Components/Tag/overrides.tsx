import React from 'react';
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, dataEpoAttr: any) => {
	return {
		Root: {
			style: ({ $variant, $disabled }: any) => {
				if ($variant === VARIANT.outlined) {
					return { ...tagDefaultStyles(props, $disabled), ...tagOutlinedStyles };
				} else return tagDefaultStyles(props, $disabled);
			},
			props: {
				...dataProps,
				...dataAria,
				'data-epo': dataEpoAttr,
				className: `tag ${props.className}`,
			},
		},
		Action: {
			style: ({ $variant, props }: any) => {
				return {
					...tagActionStyles($variant, props),
				};
			},
		},

		ActionIcon: {
			component: () => <Delete color={props.iconActionColor} />,
		},
		Text: {
			style: ({ $disabled, props }: any) => {
				return {
					...tagTextStyles($disabled, props),
				};
			},
		},
	};
};
