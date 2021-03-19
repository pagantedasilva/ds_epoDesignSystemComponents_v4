import React from 'react';
import { Tag } from 'baseui/tag';
import { IDummyProps } from './types';
import { useStyletron } from '../../Themes';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const View = (props: IDummyProps) => {
	const [theme]: typeof Theme = useStyletron();
	const { variant = 'solid', ...rest } = props;
	const dataEpoAttr = 'tag';
	const HTMLAttrs = getHTMLAttributes(props);
	return (
		<Tag
			variant={variant}
			kind="neutral"
			title={props.title}
			overrides={
				overrides(
					{
						...props,
						customColor:
							props.variant === 'outlined'
								? props.customColor || Theme.tag.tagOutlinedBaseColor
								: props.customColor || Theme.tag.tagBaseColor,
						textColor: props.textColor || Theme.tag.tagTextDefaultColor,
						actionIconColor: props.actionIconColor || props.textColor || Theme.tag.tagIconDefaultColor,
						actionHoverColor:
							props.variant === 'outlined'
								? props.actionHoverColor || Theme.tag.tagOutlinedHoverDefaultColor
								: props.actionHoverColor || Theme.tag.tagActionHoverDefaultColor,
						actionActiveColor:
							props.variant === 'outlined'
								? props.actionActiveColor || Theme.tag.tagOutlinedActionActiveDefaultColor
								: props.actionActiveColor || Theme.tag.tagActionActiveDefaultColor,
					},
					theme,
					HTMLAttrs.dataProps,
					HTMLAttrs.ariaProps,
					dataEpoAttr,
				) as any
			}
			{...rest}
		>
			{props.children}
		</Tag>
	);
};
