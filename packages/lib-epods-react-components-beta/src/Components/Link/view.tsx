import React from 'react';
import {
	linkSideBarStyle,
	LinkLabelContructor,
	LinkLabel,
	linkBaseStyles,
	iconStyles,
	linkLabelText,
	linkDisabled,
} from './styles';
import { StyledLink } from 'baseui/link';
import { BaseProvider, useStyletron } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps, IOpenInterface } from './types';
import { StyleObject } from 'styletron-react';

type EpoType = IDummyProps & withPermissionsProps;

// TODO: Review all component conditions and boilerplate code.

const View = (props: EpoType & IOpenInterface) => {
	const { allowed, displayMode, collapsed, htmlFor, ...rest } = props;
	const [css] = useStyletron();

	const LinkComponent = () => {
		if (allowed === false) {
			return (
				<span style={{ display: "inline-flex" }}> {/* TODO: remove when themeprivider is implemented */}
					<BaseProvider theme={Theme}>
						{props.navLink ? (
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
								<StyledLink
									key={props.key || 1} // TODO: is it really neccessary?
									href={props.url}
									className={css(linkBaseStyles)}
									tabIndex={props.tabIndex || 0}
									title={props.title || props.label || ''}
									{...rest}
								>
									{props.label ? props.label : props.children}
								</StyledLink>
							)}
					</BaseProvider>
				</span>
			);
		} else {
			return (
				<span style={{ display: "inline-flex" }}>
					<BaseProvider theme={Theme}>
						{props.navLink ? (
							// TODO: recover conditional router, check dependencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
							// TODO: currently material-icons dependency -> move to EPO custom Icons when the new iconography is offical
							<></>
						) : (
								<div className="epo-link">
									<StyledLink
										style={linkBaseStyles}
										key={props.key || 1}
										href={props.url}
										tabIndex={props.tabIndex || 0}
										title={props.title || props.label || ''}
										className={
											htmlFor === 'sideBar' ? css(linkSideBarStyle(collapsed as boolean) as StyleObject) : css(linkBaseStyles)
										}
										{...rest}
									>
										{/* //REVIEW: disabled state in links is not recommended */}
										<div
											aria-disabled={props.disabled}
											className={`${css(LinkLabelContructor(props))} ${props.disabled ? css(linkDisabled(Theme)) : ''
												}`}
										>
											<LinkLabel>
												{props.iconBefore && (
													<i className={`${'material-icons'} ${css(iconStyles(props))}`}>
														{props.iconBefore}
													</i>
												)}
												<div className={css(linkLabelText(Theme))}>
													{props.label ? props.label : props.children}
												</div>
												{props.iconAfter && (
													<i className={`${'material-icons'} ${css(iconStyles(props))}`}>
														{props.iconAfter}
													</i>
												)}
											</LinkLabel>
										</div>
									</StyledLink>
								</div>
							)}
					</BaseProvider>
				</span>
			);
		}
	};

	return <>{allowed === false && displayMode === 1 ? null : <LinkComponent />}</>;
};

export default View;
