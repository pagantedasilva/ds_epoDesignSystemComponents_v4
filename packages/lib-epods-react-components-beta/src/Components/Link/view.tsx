import React from 'react';
import { LinkLabel, iconStyles } from './styles';
import { StyledLink } from 'baseui/link';
import { useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { MIcon } from '../Icon';

// TODO: 
/* props.navLink ? (
	// TODO: recover conditional router, check dependencies, do we want add react-router as a peer-dependency for the developers?
	// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
*/

export const View = (props: IDummyProps) => {
	const { collapsed, htmlFor, iconAfter, iconBefore, ...rest } = props;
	const [css, theme]: any = useStyletron();

	return (
		<StyledLink
			style={{ textDecoration: 'none' }}
			key={props.key || 1}
			href={props.url}
			tabIndex={props.tabIndex || 0}
			title={props.title || props.label || ''}
			data-epo='epo-link'
			{...rest}
		>
			<LinkLabel collapsed={collapsed} disabled={props.disabled} isSidebar={(htmlFor === 'sideBar')}>
				{props.iconBefore && (
					<MIcon icon={props.iconBefore} 
						className={css({...{marginRight: props.label || props.children ? '5px' : '0'}, ...iconStyles(props)})} />
				)}
				<span>
					{props.label ? props.label : props.children}
				</span>
				{props.iconAfter && (
					<MIcon icon={props.iconAfter} 
						className={css({...{marginLeft: props.label || props.children ? '5px' : '0'}, ...iconStyles(props)})} />
				)}
			</LinkLabel>
		</StyledLink>
	);
};


