import React from 'react';
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { useStyletron } from '../../Themes';
import ClearIcon from '@material-ui/icons/Clear';
import { focusRing } from '../../Themes/base/focusRing';
import * as meta from '../../meta-data.json';

const CloseIcon = ({ color, ...args }: any) => {
	const [css, theme]: any = useStyletron();
	return (
		<ClearIcon
			{...args}
			onKeyPress={args.onClick}
			role="button"
			tabIndex={0}
			style={{
				color: color,
				fill: color,
				fontSize: '1.6rem',
				cursor: 'pointer',
				':focus': focusRing,
				width: '2.0rem',
				height: '2.0rem',
			}}
		/>
	);
};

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
			component: () => (
				<CloseIcon color={props.disabled ? theme.tag.tagIconDisabledColor : props.actionIconColor} />
			),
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
