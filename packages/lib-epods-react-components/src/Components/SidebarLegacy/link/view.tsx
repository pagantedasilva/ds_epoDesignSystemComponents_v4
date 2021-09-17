import React from 'react';
import {
	linkBaseStyle,
	linkSideBarStyle,
	linkBaseStyleDisabled,
	labelLinkSidebar,
	containerLinkSidebarExpanded,
} from './styles';
import { StyledLink as LinkBW } from 'baseui/link';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon } from '../../Icon';
import { IDummyProps, IOpenInterface } from './types';
import { withPermissionsProps } from '../../../Utilities/hoc/withPermissions';
import { useStyletron } from '../../../Themes';

type EpoType = IDummyProps & withPermissionsProps;

// TODO: Review all component conditions and boilerplate code.

export const View = (props: EpoType & IOpenInterface) => {
	const {
		allowed,
		iconColor = 'var(--epods--color-brand-blue)',
		iconBefore,
		iconAfter,
		displayMode,
		collapsed,
		bold,
		htmlFor,
		...rest
	} = props;
	const [css] = useStyletron();
	if (allowed === false) {
		return (
			<span style={{ display: 'inline-flex', width: htmlFor === 'sideBar' ? '100%' : 'inherit' }}>
				{props.navLink ? (
					// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
					// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
					<></>
				) : (
					<LinkBW
						key={props.key || 1} // TODO: is it really neccessary?
						href={props.url}
						// @ts-ignore // To investigate later more, it's blocker for build
						$style={linkBaseStyleDisabled}
						tabIndex={props.tabIndex || 0}
						title={props.title || props.label || ''}
						{...rest}
					>
						{iconBefore && <Icon for={htmlFor} icon={iconBefore} color={iconColor} />}
						{props.label ? props.label : props.children}
						{iconAfter && htmlFor == 'sideBar' ? (
							<span style={{ marginLeft: 'auto' }}>
								<Icon icon={iconAfter} color={iconColor} />
							</span>
						) : (
							<Icon icon={iconAfter as any} color={iconColor} />
						)}
					</LinkBW>
				)}
			</span>
		);
	} else {
		return (
			<span style={{ display: 'inline-flex', width: htmlFor === 'sideBar' ? '100%' : 'inherit' }}>
				{props.navLink ? (
					// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
					// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
					<></>
				) : (
					// @ts-ignore // To investigate later more, it's blocker for build
					<LinkBW
						key={props.key || 1}
						href={props.url}
						$style={htmlFor === 'sideBar' ? linkSideBarStyle() : linkBaseStyle}
						tabIndex={props.tabIndex || 0}
						title={props.title || props.label || ''}
						{...rest}
					>
						{/*<div style={htmlFor === 'sideBar' && collapsed ? containerLinkSidebarExpanded() : undefined}>*/}
						{/*	{iconBefore && (*/}
						{/*		<Icon*/}
						{/*			for={htmlFor}*/}
						{/*			size={htmlFor === 'sideBar' ? 'var(--epods--icon-size-sidebar)' : undefined}*/}
						{/*			icon={iconBefore}*/}
						{/*			color={iconColor}*/}
						{/*			style={*/}
						{/*				htmlFor === 'sideBar' && !props.label && iconAfter*/}
						{/*					? { paddingRight: 0 }*/}
						{/*					: undefined*/}
						{/*			}*/}
						{/*		/>*/}
						{/*	)}*/}
						{/*	<div style={htmlFor === 'sideBar' ? labelLinkSidebar(!iconAfter) : undefined}>*/}
						{/*		{props.label ? props.label : props.children}*/}
						{/*	</div>*/}
						{/*	{iconAfter && htmlFor === 'sideBar' ? (*/}
						{/*		<span style={props.label ? { marginLeft: 'auto' } : undefined}>*/}
						{/*			<Icon*/}
						{/*				icon={iconAfter}*/}
						{/*				color="var(--epods--color-brand-blue)"*/}
						{/*				style={!props.label ? { paddingLeft: 0 } : undefined}*/}
						{/*			/>*/}
						{/*		</span>*/}
						{/*	) : (*/}
						{/*		<Icon icon={iconAfter || ''} color="var(--epods--color-brand-blue)" />*/}
						{/*	)}*/}
						{/*</div>*/}
					</LinkBW>
				)}
			</span>
		);
	}
};
