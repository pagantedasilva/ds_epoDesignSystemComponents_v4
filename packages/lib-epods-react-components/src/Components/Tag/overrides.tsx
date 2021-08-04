import React from 'react';
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import * as meta from '../../meta-data.json';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, theme: any) => {
	return {
		Root: {
			style: ({ $disabled, $theme, $isHovered }: any) => {
				if (props.variant === VARIANT.outlined) {
					return {
						...tagDefaultStyles(props, $disabled, $theme),
						...tagOutlinedStyles(props, $theme),
					};
				} else return tagDefaultStyles(props, $disabled, $theme);
			},
			props: {
				...getBaseCustomProps(props),
				...dataProps,
				...dataAria,
				'data-epo': `epo-tag-${meta.version}`,
				part: `epo-tag-${meta.version}`,
				className: `tag ${props.className}`,
			},
		},
		Action: {
			style: ({ $variant, $theme, $isHovered }: any) => {
				return {
					...tagActionStyles(props, $variant, $theme),
				};
			},
			props: {
				'data-testid': 'tag-close-button',
			},
		},
		ActionIcon: {
			component: () => <Delete color={props.disabled ? theme.tag.tagIconDisabledColor : props.actionIconColor} />,
		},
		Text: {
			style: ({ $theme }: any) => {
				return {
					...tagTextStyles(props, $theme),
				};
			},
		},
	};
};
