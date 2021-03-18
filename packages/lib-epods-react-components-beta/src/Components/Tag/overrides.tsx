import React from 'react';
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
import { css } from '@storybook/theming';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, dataEpoAttr: any) => {
	return {
		Root: {
			style: ({ $variant, $disabled }: any) => {
				if ($variant === VARIANT.outlined) {
					console.log('outlined');
					return { ...tagDefaultStyles(props, $disabled), ...tagOutlinedStyles };
				} else {
					console.log('no - outlined');
					return tagDefaultStyles(props, $disabled);
				}
			},
			props: {
				...dataProps,
				...dataAria,
				'data-epo': dataEpoAttr,
				className: `tag ${props.className}`,
			},
		},
		Action: {
			style: ({ $variant }: any) => {
				return {
					...tagActionStyles(props, $variant),
				};
			},
		},

		ActionIcon: {
			component: () => <Delete color={props.iconActionColor} />,
		},
		Text: {
			style: ({ $disabled }: any) => {
				console.log('props.textColor 001', props.textColor);
				return {
					...tagTextStyles(props, $disabled),
				};
			},
		},
	};
};
