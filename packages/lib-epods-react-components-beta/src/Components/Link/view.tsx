import React from 'react';
import {
	linkBaseStyle,
	linkSideBarStyle,
	linkBaseStyleDisabled,
	LinkLabelContructor, LinkLabel, LinkLabelText
} from './styles';
import { StyledLink as LinkBW } from 'baseui/link';
import { BaseProvider, useStyletron } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps, IOpenInterface } from './types';


type EpoType = IDummyProps & withPermissionsProps;

// TODO: Review all component conditions and boilerplate code.

const View = (props: EpoType & IOpenInterface) => {
	const { allowed, displayMode, collapsed, htmlFor, ...rest } = props;
	const [css]: any = useStyletron();

	const LinkComponent = () => {
		if (allowed === false) {
			return (
				<BaseProvider theme={Theme}>
					{props.navLink ? (
						// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
						// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
						<></>
					) : (
						<LinkBW
							key={props.key || 1} // TODO: is it really neccessary?
							href={props.url}
							className={css(linkBaseStyleDisabled)}
							tabIndex={props.tabIndex || 0}
							title={props.title || props.label || ''}
							{...rest}
						>
							{props.label ? props.label : props.children}
						</LinkBW>
					)}
				</BaseProvider>
			);
		} else {
			return (
				<BaseProvider theme={Theme}>
					{props.navLink ? (
						// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
						// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
						// TODO: currently material-icons dependency -> move to EPO custom Icons when the new iconography is offical
						// TODO: @Marta: anage font and icon sizes depending on the viewport
						<></>
					) : (
						<LinkBW
							key={props.key || 1}
							href={props.url}
							tabIndex={props.tabIndex || 0}
							title={props.title || props.label || ''}
							className={
								htmlFor === 'sideBar' ? css(linkSideBarStyle(collapsed)) : css(linkBaseStyle(props))
							}
							{...rest}
						>
							<LinkLabelContructor htmlFor="sideBar" collapsed={true}>
								<LinkLabelContructor htmlFor="sideBar" collapsed={false}>
									<LinkLabel>
										<i className="material-icons">{props.iconBefore}</i> 
										<LinkLabelText iconBefore={props.iconBefore} iconAfter={props.iconAfter}>
											{props.label ? props.label : props.children}
										</LinkLabelText>
										<i className="material-icons">{props.iconAfter}</i> 
									</LinkLabel>
								</LinkLabelContructor>
							</LinkLabelContructor>
						</LinkBW>
					)}
				</BaseProvider>
			);
		}
	};

	return <>{allowed === false && displayMode === 1 ? null : <LinkComponent />}</>;
};

export default View;

