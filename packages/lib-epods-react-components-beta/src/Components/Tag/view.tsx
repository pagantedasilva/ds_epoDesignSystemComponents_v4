import React from 'react';
import { Tag } from 'baseui/tag';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const View = (props: IDummyProps) => {
	const { textColor = 'pink', variant = 'solid', color = '#E8EAF6', ...rest } = props;
	const dataEpoAttr = 'tag';
	const HTMLAttrs = getHTMLAttributes(props);

	return (
		<Tag
			variant={variant}
			kind="custom"
			title={props.title}
			color={props.color || 'green'}
			// textColor={textColor}
			actionHoverColor={props.actionHoverColor}
			iconActionColor={textColor}
			overrides={customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps, dataEpoAttr) as any}
			{...rest}
		>
			{props.children}
		</Tag>
	);
};
