import { useStyletron } from 'baseui';
import React from 'react';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps) => {
	const { ariaLabelledby } = props;
	const [css, theme] = useStyletron();
	
	return (
		<span
			aria-labelledby={ariaLabelledby}
			className={css(BadgeStyles(props.theme)) + ' ' + props.className}
		>
			{props.children}
		</span>
	);
};
