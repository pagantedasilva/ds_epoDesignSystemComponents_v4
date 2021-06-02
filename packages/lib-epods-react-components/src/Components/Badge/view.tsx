import { useStyletron } from 'baseui';
import React from 'react';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps & { rootref: any }) => {
	const { rootref, className, ...rest } = props;
	const [css, theme] = useStyletron();
	const classNames = className ? css(BadgeStyles(props.theme)) + ' ' + className : css(BadgeStyles(props.theme));

	return (
		<span ref={rootref} className={classNames} {...rest}>
			{props.children}
		</span>
	);
};
