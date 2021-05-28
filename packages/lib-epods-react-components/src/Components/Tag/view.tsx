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

	const {
		variant = 'solid',
		rootref,
		hoverColor,
		activeColor,
		actionHoverColor,
		actionActiveColor,
		actionIconColor,
		...rest
	} = props;

	const _hoverColor = !hoverColor && actionHoverColor ? actionHoverColor : hoverColor;
	const _activeColor = !activeColor && actionActiveColor ? actionActiveColor : activeColor;

	const dataEpoAttr = 'epo-tag';
	const HTMLAttrs = getHTMLAttributes(props);
	const defaultColors = {
		customColor:
			props.variant === 'outlined'
				? props.customColor || theme.tag.tagOutlinedBaseColor
				: props.customColor || theme.tag.tagBaseColor,
		textColor: props.textColor || theme.tag.tagTextDefaultColor,
		actionIconColor: props.actionIconColor || props.textColor || theme.tag.tagIconDefaultColor,
		hoverColor:
			props.variant === 'outlined'
				? _hoverColor || theme.tag.tagOutlinedHoverDefaultColor
				: _hoverColor || theme.tag.tagActionHoverDefaultColor,
		activeColor:
			props.variant === 'outlined'
				? _activeColor || theme.tag.tagOutlinedActionActiveDefaultColor
				: _activeColor || theme.tag.tagActionActiveDefaultColor,
	};
	return (
		<Tag
			variant={variant}
			//kind="neutral"
			ref={rootref}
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
