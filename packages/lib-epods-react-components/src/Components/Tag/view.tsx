import React from 'react';
import { Tag } from 'baseui/tag';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';

export const View = (props: IDummyProps) => {
	//need css var to use the theme properly
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [css, theme]: any = useStyletron();

	const { variant = 'solid', ...rest } = props;
	const dataEpoAttr = 'epo-tag';
	const HTMLAttrs = getHTMLAttributes(props);
	const defaultColors = {
		customColor:
			props.variant === 'outlined'
				? props.customColor || theme.tag.tagOutlinedBaseColor
				: props.customColor || theme.tag.tagBaseColor,
		textColor: props.textColor || theme.tag.tagTextDefaultColor,
		actionIconColor: props.actionIconColor || props.textColor || theme.tag.tagIconDefaultColor,
		actionHoverColor:
			props.variant === 'outlined'
				? props.actionHoverColor || theme.tag.tagOutlinedHoverDefaultColor
				: props.actionHoverColor || theme.tag.tagActionHoverDefaultColor,
		actionActiveColor:
			props.variant === 'outlined'
				? props.actionActiveColor || theme.tag.tagOutlinedActionActiveDefaultColor
				: props.actionActiveColor || theme.tag.tagActionActiveDefaultColor,
	};
	return (
		<Tag
			variant={variant}
			//kind="neutral"
			title={props.title}
			overrides={
				overrides(
					{
						...props,
						...defaultColors,
					},
					HTMLAttrs.dataProps,
					HTMLAttrs.ariaProps,
					dataEpoAttr,
					theme,
				) as any
			}
			{...rest}
		>
			{props.children}
		</Tag>
	);
};
