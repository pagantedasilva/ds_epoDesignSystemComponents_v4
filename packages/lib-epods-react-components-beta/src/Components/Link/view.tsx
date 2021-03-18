import React from 'react';
import { iconStyles, iconBeforeStyles, iconAfterStyles, StyledLink } from './styles';
import { IDummyProps } from './types';
import { MIcon } from '../Icon';
import { useStyletron } from '../../Themes';

// TODO:
/* props.navLink ? (
	// TODO: recover conditional router, check dependencies, do we want add react-router as a peer-dependency for the developers?
	// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
*/

export const View = (props: IDummyProps) => {
	const { collapsed, htmlFor, iconAfter, iconBefore, tabIndex = 0, ...rest } = props;
	const [css, theme]: any = useStyletron();

	return (
		<StyledLink data-epo="epo-link" isSidebar={htmlFor === 'sideBar'} tabIndex={tabIndex} {...rest}>
			{props.iconBefore && (
				<MIcon
					icon={props.iconBefore}
					className={css({ ...iconBeforeStyles(props, theme), ...iconStyles(props, theme) })}
				/>
			)}
			{!props.collapsed && props.children}
			{props.iconAfter && (
				<MIcon
					icon={props.iconAfter}
					className={css({ ...iconAfterStyles(props, theme), ...iconStyles(props, theme) })}
				/>
			)}
		</StyledLink>
	);
};
