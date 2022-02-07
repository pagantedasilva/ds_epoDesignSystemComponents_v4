import { useStyletron } from 'baseui';
import React from 'react';
import { BadgeStyles } from './styles';
import { IBadgeProps } from './types';
import * as meta from '../../meta-data.json';

export const View = (props: IBadgeProps & { rootref: any }) => {
	const { rootref, className, disabled = false, theme = 'grey', size = 'default', ...rest } = props;
	let determinateSize;
	switch (size) {
		case 'mini':
			determinateSize = 'compact';
			break;
		case 'compact':
			determinateSize = 'compact';
			break;
		case 'default':
			determinateSize = 'default';
			break;
		case 'large':
			determinateSize = 'default';
			break;
		default:
			determinateSize = 'default';
	}
	const [css] = useStyletron();
	const classNames = className ? css(BadgeStyles(theme, disabled, determinateSize)) + ' ' + className : css(BadgeStyles(theme, disabled, determinateSize));

	return (
		<span data-epo={`epo-badge-${meta.version}`} ref={rootref} className={classNames} {...rest}>
			{props.children}
		</span>
	);
};
