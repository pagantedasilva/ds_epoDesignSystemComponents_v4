import React from 'react';
import { StyleObject } from 'styletron-react';
import { RoleIndicatorProps } from '.';
import { Container } from '../../Lib/Container';
import { useStyletron } from '../../Themes';
import { LayerTooltip } from '../Layer';
import { TETHER_PLACEMENT } from '../Tooltip/types';
import { Paragraph } from '../Typography';
import { avatarStyles, nameStyles, rootStyles } from './styles';

export const Avatar = ({
	code,
	avatarProps = { className: '' },
	size,
	outlined = true,
}: { code?: string; avatarProps?: any; size?: string; outlined?: boolean } & Omit<
	React.ComponentProps<'div'>,
	'ref'
>) => {
	const { className, ...restAvatarProps } = avatarProps;
	const [css] = useStyletron();

	return (
		<div {...restAvatarProps} className={`${className} ${css(avatarStyles(size, !outlined) as StyleObject)}`} data-testid='epo-role-code'>
			{code?.toUpperCase()}
		</div>
	);
};
