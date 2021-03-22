import React from 'react';
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
<<<<<<< HEAD
import { css } from '@storybook/theming';
=======
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, dataEpoAttr: any, theme: typeof Theme) => {
	return {
		Root: {
<<<<<<< HEAD
			style: ({ $variant, $disabled }: any) => {
				if ($variant === VARIANT.outlined) {
					console.log('outlined');
					return { ...tagDefaultStyles(props, $disabled), ...tagOutlinedStyles };
				} else {
					console.log('no - outlined');
					return tagDefaultStyles(props, $disabled);
				}
=======
			style: ({ $disabled, $theme }: typeof Theme) => {
				if (props.variant === VARIANT.outlined) {
					return { ...tagDefaultStyles(props, $disabled, $theme), ...tagOutlinedStyles(props, $theme) };
				} else return tagDefaultStyles(props, $disabled, $theme);
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e
			},
			props: {
				...dataProps,
				...dataAria,
				'data-epo': dataEpoAttr,
				className: `tag ${props.className}`,
			},
		},
		Action: {
<<<<<<< HEAD
			style: ({ $variant }: any) => {
				return {
					...tagActionStyles(props, $variant),
=======
			style: ({ $variant, $theme }: typeof Theme) => {
				return {
					...tagActionStyles(props, $variant, $theme),
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e
				};
			},
		},
		ActionIcon: {
			component: () => <Delete color={props.disabled ? Theme.tag.tagIconDisabledColor : props.actionIconColor} />,
		},
		Text: {
<<<<<<< HEAD
			style: ({ $disabled }: any) => {
				console.log('props.textColor 001', props.textColor);
				return {
					...tagTextStyles(props, $disabled),
=======
			style: ({ $theme }: typeof Theme) => {
				return {
					...tagTextStyles(props, $theme),
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e
				};
			},
		},
	};
};
