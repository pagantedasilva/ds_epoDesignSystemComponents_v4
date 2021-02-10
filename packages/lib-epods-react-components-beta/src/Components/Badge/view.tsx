import { useStyletron } from 'baseui';
import React from 'react';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps) => {
	const { ariaLabelledby } = props;
	const [css, theme] = useStyletron();
	
	return (
		<span
			aria-label={props.ariaLabel || props.children}
			aria-labelledby={ariaLabelledby}
			className={css(BadgeStyles(props.theme)) + ' ' + props.spacing + ' ' + props.className}
		>
			{props.children}
		</span>
	);
};
