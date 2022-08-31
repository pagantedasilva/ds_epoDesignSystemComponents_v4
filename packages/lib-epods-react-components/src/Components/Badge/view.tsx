import { useStyletron } from 'baseui';
import React from 'react';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';
import * as meta from '../../meta-data.json';

export const View = (props: IBadgeProps & { rootref: any }) => {
	const { rootref, className, disabled = false, theme = 'grey', size = 'default', ...rest } = props;

	const determinateSize = ['mini', 'compact'].includes(size) ? 'compact' : 'default';

	const [css] = useStyletron();
	const classNames = className ? css(BadgeStyles(theme, disabled, determinateSize, rest)) + ' ' + className : css(BadgeStyles(theme, disabled, determinateSize, rest));

	return (
		<span data-epo={`epo-badge-${meta.version}`} ref={rootref} className={classNames} {...rest}>
			{props.children}
		</span>
	);
};
