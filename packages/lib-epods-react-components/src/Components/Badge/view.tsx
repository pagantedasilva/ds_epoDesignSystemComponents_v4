import { useStyletron } from 'baseui';
import React from 'react';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps & { rootref: any }) => {
	const { rootref, className, disabled = false, theme = "grey", ...rest } = props;
	const [css] = useStyletron();
	const classNames = className ? css(BadgeStyles(theme, disabled)) + ' ' + className : css(BadgeStyles(theme, disabled));

	return (
		<span ref={rootref} className={classNames} {...rest}>
			{props.children}
		</span>
	);
};
