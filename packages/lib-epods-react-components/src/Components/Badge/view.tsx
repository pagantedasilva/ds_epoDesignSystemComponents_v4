import { useStyletron } from 'baseui';
import React from 'react';
import * as meta from '../../meta-data.json';
import { Tooltip } from '../Tooltip';
import { BadgeStyles, DotBadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps & { rootref: any }) => {
	const { rootref, className, disabled = false, theme = 'grey', size = 'default', ...rest } = props;

	const determinateSize = ['mini', 'compact'].includes(size) ? 'compact' : 'default';

	const [css] = useStyletron();
	const classNames = className
		? css(BadgeStyles(theme, disabled, determinateSize, rest)) + ' ' + className
		: css(BadgeStyles(theme, disabled, determinateSize, rest));

	return (
		<span data-epo={`epo-badge-${meta.version}`} ref={rootref} className={classNames} {...rest}>
			{props.children}
		</span>
	);
};

export const DotBadge = (props: IBadgeProps & { rootref: any }) => {
	const { rootref, className, size = 'default' } = props;
	const [css] = useStyletron();

	const classNames = className ? css(DotBadgeStyles(size)) + ' ' + className : css(DotBadgeStyles(size));

	return (
		<Tooltip content={props.children} placement="top">
			<span data-epo={`epo-dot-badge-${meta.version}`} ref={rootref} className={classNames}></span>
		</Tooltip>
	);
};
