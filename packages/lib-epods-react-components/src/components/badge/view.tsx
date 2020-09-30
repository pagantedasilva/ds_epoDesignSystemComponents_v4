import React from 'react';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps) => {
	const { color = 'red', ariaLabelledby = 'badge' } = props;

	return (
		<ThemeProvider theme={Theme}>
			<span
				aria-label={props.ariaLabel || props.children}
				aria-labelledby={ariaLabelledby}
				style={BadgeStyles(color)}
				className={props.spacing}
			>
				{props.children}
			</span>
		</ThemeProvider>
	);
};
