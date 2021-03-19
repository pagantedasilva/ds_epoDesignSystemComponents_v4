import React from 'react';
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, dataEpoAttr: any, theme: typeof Theme) => {
	return {
		Root: {
			style: ({ $disabled, $theme }: typeof Theme) => {
				if (props.variant === VARIANT.outlined) {
					return { ...tagDefaultStyles(props, $disabled, $theme), ...tagOutlinedStyles(props, $theme) };
				} else return tagDefaultStyles(props, $disabled, $theme);
			},
			props: {
				...dataProps,
				...dataAria,
				'data-epo': dataEpoAttr,
				className: `tag ${props.className}`,
			},
		},
		Action: {
			style: ({ $variant, $theme }: typeof Theme) => {
				return {
					...tagActionStyles(props, $variant, $theme),
				};
			},
		},
		ActionIcon: {
			component: () => <Delete color={props.disabled ? Theme.tag.tagIconDisabledColor : props.actionIconColor} />,
		},
		Text: {
			style: ({ $theme }: typeof Theme) => {
				return {
					...tagTextStyles(props, $theme),
				};
			},
		},
	};
};
