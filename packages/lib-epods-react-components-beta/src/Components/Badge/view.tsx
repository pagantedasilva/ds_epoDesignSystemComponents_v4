import React from 'react';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps) => {
	const { color = 'red', ariaLabelledby = 'badge' } = props;

	return (
		<span
			aria-label={props.ariaLabel || props.children}
			aria-labelledby={ariaLabelledby}
			style={BadgeStyles(color)}
			className={props.spacing}
		>
			{props.children}
		</span>
	);
};
