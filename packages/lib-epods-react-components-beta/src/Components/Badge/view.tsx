import React from 'react';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/index';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps) => {
	const { color = 'red', ariaLabelledby = 'badge' } = props;

	return (
		<BaseProvider theme={Theme}>
			<span
				aria-label={props.ariaLabel || props.children}
				aria-labelledby={ariaLabelledby}
				style={BadgeStyles(color)}
				className={props.spacing}
			>
				{props.children}
			</span>
		</BaseProvider>
	);
};
