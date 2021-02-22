import { useStyletron } from 'baseui';
import React from 'react';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const View = (props: IBadgeProps) => {
	const [css, theme] = useStyletron();
	const HTMLAttrs = getHTMLAttributes(props);

	return (
		<span
			id={props.HtmlId}
			key={props.HtmlKey}
			ref={props.HtmlRef}
			title={props.HtmlTitle}
			{...HTMLAttrs.dataProps}
			{...HTMLAttrs.ariaProps}
			className={css(BadgeStyles(props.theme)) + ' ' + props.className}
		>
			{props.children}
		</span>
	);
};
