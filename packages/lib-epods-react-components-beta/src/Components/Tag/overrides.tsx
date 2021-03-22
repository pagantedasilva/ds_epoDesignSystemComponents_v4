import React from 'react';
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
<<<<<<< HEAD
<<<<<<< HEAD
import { css } from '@storybook/theming';
=======
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e
=======
>>>>>>> 317d1b9451d0ba3a46b1669792af235628baa11b

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, dataEpoAttr: any, theme: any) => {
	return {
		Root: {
<<<<<<< HEAD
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
=======
			style: ({ $disabled, $theme }: any) => {
>>>>>>> 317d1b9451d0ba3a46b1669792af235628baa11b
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
<<<<<<< HEAD
			style: ({ $variant }: any) => {
				return {
					...tagActionStyles(props, $variant),
=======
			style: ({ $variant, $theme }: typeof Theme) => {
=======
			style: ({ $variant, $theme }: any) => {
>>>>>>> 317d1b9451d0ba3a46b1669792af235628baa11b
				return {
					...tagActionStyles(props, $variant, $theme),
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e
				};
			},
		},
		ActionIcon: {
			component: () => <Delete color={props.disabled ? theme.tag.tagIconDisabledColor : props.actionIconColor} />,
		},
		Text: {
<<<<<<< HEAD
<<<<<<< HEAD
			style: ({ $disabled }: any) => {
				console.log('props.textColor 001', props.textColor);
				return {
					...tagTextStyles(props, $disabled),
=======
			style: ({ $theme }: typeof Theme) => {
=======
			style: ({ $theme }: any) => {
>>>>>>> 317d1b9451d0ba3a46b1669792af235628baa11b
				return {
					...tagTextStyles(props, $theme),
>>>>>>> d62a904b7692994f75e384aaaca894e50e04f03e
				};
			},
		},
	};
};
